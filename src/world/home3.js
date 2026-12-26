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
'####.########.#eeM###.#',
'#.................#M###',
'#...ttt.........ee..###',
'#...ttt.#####t#.......#',
'#...ttt.#......#......#',
'#.......#......#......#',
'##.....##......##.....#',
'####x##################',
'#######################'],{name:"Hamza's home",outdoor:false,out:'0',paint:{img:'home3',sx:0,sy:0}});
 /* fix the rows the template above simplifies (bed, desk, wardrobe, kitchen) */
 const R=(x0,x1,y0,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m.t[y][x]=c};
 R(0,22,4,10,'.');R(0,0,4,10,'#');R(22,22,4,10,'#');
 R(1,3,4,4,'#');R(5,7,4,4,'#');R(4,6,6,8,'t');R(1,1,10,10,'#');R(7,7,10,10,'#');
 R(8,8,4,4,'#');R(8,8,7,10,'#');R(15,15,4,4,'#');R(15,15,7,10,'#');
 R(9,13,4,4,'#');R(9,9,7,7,'#');R(10,12,7,7,'t');R(13,13,7,7,'#');
 R(20,21,4,6,'e');R(18,19,4,4,'#');m.t[5][18]='#';m.t[5][19]='M';R(16,17,8,10,'#');
 m.extra=[];const O=(k,x,y,o)=>m.extra.push(Object.assign({sp:'h3_'+k,x:x*16,y:y*16,w:HOME3DATA[k][2]/2,h:HOME3DATA[k][3]/2},o||{}));
 O('sofaS',2.6,5.05);O('tv',6.2,5.05);O('clock',4.45,3.3,{z:0});O('rugT',2.3,8.3,{z:-999});O('table',5.0,8.6);O('plant',1.4,11);O('lamp',7.35,11);
 O('fridge',9.6,5.05);O('stove',10.85,5.05);O('sink',12.8,5.05);O('spices',12.8,3.4,{z:0});O('mida',11.5,8.2);O('poufO',9.55,8.1);O('poufT',13.45,8.1);
 O('bed1',21.1,6.6);O('desk',18.95,6.25);O('wardrobe',16.95,10.95);O('rugR',19.4,9.4,{z:-999});O('rugP',21.2,10.6,{z:-999});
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
