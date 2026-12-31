/* src/world/home3.js
   Hamza's house as one map (assets/art/home3.png, 23×13 squares, from the creator's empty-house
   painting), furnished with the creator's furniture sheet (home3-furniture.png): the living room on
   the left (sofa, TV, the family table, the front door), the kitchen in the middle (fridge, stove
   with the tagine, sink, the low mida with poufs), Hamza's bedroom on the right (desk with the mushaf
   under the window, bed in the corner, wardrobe, rug, prayer rug). Arched doorways join the rooms.
   The old 'home', 'bedroom' and 'kitchen' maps now all lead here: their squares go through HM3, BR3
   and KT3. (All files share one scope and load in the order of src/manifest.json.) */
const H3={};
ARTP.then(()=>Promise.all([loadImg('home3','art/home3.png'),loadImg('home3furn','art/home3-furniture.png')])).then(()=>{const im=IMG.home3furn;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(HOME3DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);H3[k]=c;SP['h3_'+k]=c}
 const m=MAPS.home;if(m){m.extra=m.extra.filter(o=>String(o.sp).startsWith('h3_'));m.pre=null;m.objs=null}});
{const m=gridMap('home',[
'#######################',
'#######################',
'#######################',
'#######################',
'####.#########.#..##ee#',
'#.................#Mee#',
'#...................ee#',
'#.......#......#......#',
'#.......#......###....#',
'#.......#......###....#',
'##.....##......###....#',
'####x##################',
'#######################'],{name:"Hamza's home",outdoor:false,out:'0',paint:{img:'home3',sx:0,sy:0}});
 /* the furniture: src/world/furniture-layout.js (map editor → Furniture) */
 warp(m,4,11,'village',5,7,'down')}
const H3BED={x:21.1*16,base:6.6*16};
LYING_Y=H3BED.base+.5;
/* ---------- old squares of the three rooms → the house ---------- */
function h3open(x,y){const r=MAPS.home.t[y];return !!r&&WALK.has(r[x])}
function h3snap(x,y){if(h3open(x,y))return [x,y];for(let r=1;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&h3open(x+dx,y+dy))return [x+dx,y+dy];return [x,y]}
const HM3_T={'5,5':[4,6],'7,4':[7,8],'7,3':[7,6],'3,6':[2,8],'6,2':[6,4],'4,7':[4,10],'5,7':[4,10],'6,6':[5,9],'5,2':[5,9],'9,6':[7,9],'10,6':[7,9]};
const BR3_T={'2,3':[20,5],'4,4':[19,6],'4,7':[18,9],'5,7':[18,9],'9,4':[21,9],'5,3':[19,6],'6,3':[19,6],'4,5':[19,7]};
const KT3_T={'3,1':[12,4],'5,1':[10,4],'8,1':[9,4],'4,4':[11,7],'8,6':[14,10],'1,6':[9,10],'6,2':[11,5],'1,5':[9,5],'0,5':[9,5]};
function HM3(x,y){const t=HM3_T[x+','+y];if(t)return t.slice();return h3snap(Math.max(1,Math.min(7,x)),Math.max(4,Math.min(10,y+3)))}
function BR3(x,y){const t=BR3_T[x+','+y];if(t)return t.slice();return h3snap(16+Math.min(5,Math.max(0,Math.round((x-1)*5/9))),Math.max(4,Math.min(10,y+2)))}
function KT3(x,y){const t=KT3_T[x+','+y];if(t)return t.slice();return h3snap(9+Math.min(5,Math.max(0,Math.round((x-1)*5/8))),Math.max(4,Math.min(10,y+3)))}
function inBedroom(){return G.map==='bedroom'||(G.map==='home'&&G.x>=16)}
/* getting out of bed: the old code gives bedroom squares */
{const _gu=getUp;getUp=function(x=4,y=4,dir='down'){if(G.map==='home'){[x,y]=BR3(x,y)}return _gu(x,y,dir)}}
/* lying in the new bed: Hamza's head on the pillow, the blanket pulled up to his chin */
drawLying=function(cx,cy){const bed=H3.bed1,hm=C2.hamza0;if(!bed||!hm)return;
 const bw=bed.width/2,bh=bed.height/2,bx=H3BED.x-bw/2-cx,by=H3BED.base-bh-cy;
 const hh=Math.round(hm.height*.42),hw=hm.width;g.drawImage(hm,0,0,hw,hh,H3BED.x-hw/4-cx,by+bh*.36-hh/2,hw/2,hh/2);
 const s=Math.round(bed.height*.36);g.drawImage(bed,0,s,bed.width,bed.height-s,bx,by+s/2,bw,bh-s/2);
 if(P.emote&&clock<P.emote.until)drawEmote(P.emote.k,H3BED.x-6-cx,by+bh*.36-hh/2-14,clock-P.emote.t0)};
/* the family scene starts when Hamza walks into the living room after waking up */
{const _os=onStep;onStep=function(){_os.apply(this,arguments);if(G.map==='home'&&G.ch===0&&G.f.wake&&!G.f.introDone&&G.x<=7&&!busy)run(familyScene)}}
/* the TV is painted furniture now: its NPC is only a talk spot */
{const d=NPCDEFS.find(n=>n.id==='tv');if(d)d.draw=()=>{}}
/* the old separate rooms are gone: every visit lands in the house */
delete MAPS.bedroom;delete MAPS.kitchen;
