/* src/world/hosp3.js
   The hospital from the creator's empty-floor paintings, furnished piece by piece from the creator's
   medical tools sheet, so later stories can use each bed, curtain and machine.
   Ground floor (hosp3-g.png, 21×16): emergency room with two beds and monitors (top left), a ward
   with four beds (top right), waiting chairs, reception with the nurse, the stairs (right), the glass
   entrance doors (bottom). First floor (hosp3-1.png, 26×20): intensive care with three beds and the
   operating room (bottom), the doctor's office, X-ray and a screen (middle corridor), the stairs.
   Old hospital squares go through HQ0 / HQ1. (All files share one scope and load in the order of src/manifest.json.) */
const HQ={};
ARTP.then(()=>Promise.all([loadImg('hosp3g','art/hosp3-g.png'),loadImg('hosp31','art/hosp3-1.png'),loadImg('hosp3furn','art/hosp3-furniture.png')])).then(()=>{const im=IMG.hosp3furn;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(HOSP3DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);HQ[k]=c;SP['hq_'+k]=c}
 for(const id of ['hosp0','hosp1']){const m=MAPS[id];if(m){m.pre=null;m.objs=null}}});
function hqMap(id,w,h,img,name,build){const rows=[];for(let y=0;y<h;y++)rows.push('#'.repeat(w));const m=gridMap(id,rows,{name,outdoor:false,out:'#',enc:false,paint:{img,sx:0,sy:0}});
 const R=(x0,x1,y0,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m.t[y][x]=c};m.extra=[];
 const O=(k,x,y,o)=>m.extra.push(Object.assign({sp:'hq_'+k,x:x*16,y:y*16,w:HOSP3DATA[k][2]/2,h:HOSP3DATA[k][3]/2},o||{}));build(m,R,O);return m}
/* ---------- ground floor ---------- */
hqMap('hosp0',21,16,'hosp3g','Hospital — ground floor',(m,R,O)=>{
 R(1,8,4,6,'.');R(10,19,4,6,'.');R(5,6,7,9,'.');R(14,15,7,9,'.');R(1,15,10,14,'.');R(17,19,11,14,'.');R(18,19,10,10,'.');R(16,19,13,14,'.');R(10,11,15,15,'x');
 /* emergency room */
 O('monitor',1.5,5.0);O('bed',3.5,5.9);O('iv',4.5,4.9);O('monitor',6.5,5.0);O('bed',7.5,5.9);O('iv',8.5,4.9);
 for(const [x,y] of [[1,4],[3,4],[3,5],[4,4],[6,4],[7,4],[7,5],[8,4]])m.t[y][x]='#';
 /* the ward */
 for(const bx of [11,14,16,18]){O('bed',bx+.5,5.9);R(bx,bx,4,5,'#')}
 O('bedside',12.5,5.1);O('bedside',17.5,5.1);m.t[4][12]='#';m.t[4][17]='#';
 /* lobby: waiting chairs, water, cabinet, reception, wheelchair, stretcher, plants */
 O('chairs',2.6,11.0);R(1,3,10,10,'#');O('cooler',4.5,11.0);m.t[10][4]='#';O('chairs',2.6,13.3);R(1,3,12,12,'#');O('plant',1.2,15.0);m.t[14][1]='#';
 O('cabinet',7.5,11.0);m.t[10][7]='#';O('reception',10.5,12.4);R(9,11,11,11,'#');O('lightbox',12.6,9.4,{z:0});
 O('wheelchair',13.6,13.0);m.t[12][13]='#';O('stretcher',15.6,14.9);R(14,16,14,14,'#');O('plant',19.4,15.0);m.t[14][19]='#';
 warp(m,10,15,'souk',-31,-15,'down');warp(m,11,15,'souk',-31,-15,'down');
 warp(m,18,10,'hosp1',-23,-17,'down');warp(m,19,10,'hosp1',-24,-17,'down')});
/* ---------- first floor ---------- */
hqMap('hosp1',26,20,'hosp31','Hospital — level 2',(m,R,O)=>{
 R(1,5,5,5,'.');R(7,11,5,5,'.');R(13,16,5,5,'.');R(18,24,5,7,'.');R(18,19,8,17,'.');
 for(const x of [4,8,14])R(x,x,6,9,'.');R(1,17,10,11,'.');R(4,4,12,15,'.');R(1,9,16,17,'.');R(11,16,16,17,'.');m.t[17][17]='.';
 R(23,24,13,16,'.');R(21,22,14,17,'.');R(20,24,17,17,'.');m.t[16][20]='.';
 /* intensive care */
 O('monitor',1.5,16.6);O('bed',2.5,16.9);O('monitor',3.5,16.6);O('bed',5.5,16.9);O('iv',6.5,16.4);O('bed',8.5,16.9);O('iv',9.5,16.4);
 for(const [x,y] of [[1,16],[2,16],[3,16],[5,16],[6,16],[8,16],[9,16]])m.t[y][x]='#';
 /* operating room */
 O('ortable',13.5,17.3);m.t[16][13]='#';m.t[17][13]='#';O('orlamp',13.5,16.4,{z:9999});O('trolley',15.5,16.9);m.t[16][15]='#';O('stool',11.6,17.8);m.t[17][11]='#';O('sink',16.5,16.9);m.t[16][16]='#';
 /* middle corridor: office, cabinet, X-ray, lightbox, screen */
 O('desk',2.4,11.6);R(1,2,10,11,'#');O('cabinet',5.5,11.0);m.t[10][5]='#';O('xray',9.5,11.9);m.t[10][9]='#';m.t[10][10]='#';O('lightbox',12.0,9.5,{z:0});O('screen',16.0,11.4);m.t[10][15]='#';m.t[10][16]='#';
 /* top rooms and the landing */
 O('cooler',2.5,6.0);m.t[5][2]='#';O('plant',9.5,6.0);m.t[5][9]='#';O('chairs',15.6,6.1);m.t[5][15]='#';m.t[5][16]='#';
 O('wheelchair',19.5,7.0);m.t[6][19]='#';O('stretcher',22.0,7.0);m.t[6][21]='#';m.t[6][22]='#';O('plant',24.4,7.0);m.t[6][24]='#';
 warp(m,23,13,'hosp0',-18,-13,'down');warp(m,24,13,'hosp0',-19,-13,'down')});
/* ---------- old hospital squares → the new floors ---------- */
function hqSnap(id,x,y){const t=MAPS[id].t,open=(a,b)=>!!t[b]&&WALK.has(t[b][a]);if(open(x,y))return [x,y];
 for(let r=1;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&open(x+dx,y+dy))return [x+dx,y+dy];return [x,y]}
const HQ0_T={'31,15':[10,14],'15,12':[10,14],'5,10':[4,6],'78,17':[18,13],'77,17':[18,13]},HQ1_T={'77,17':[23,17],'78,17':[23,17]};
function HQ0(x,y){const t=HQ0_T[x+','+y];return t?t.slice():hqSnap('hosp0',Math.round(x*20/62),Math.round(y*15/17))}
function HQ1(x,y){const t=HQ1_T[x+','+y];return t?t.slice():hqSnap('hosp1',Math.round(x*25/61),Math.round(y*19/16))}
/* ---------- the hospital's people, in the new rooms ---------- */
{const set=(id,at,draw)=>{const d=NPCDEFS.find(n=>n.id===id);if(!d)return;d.at=at;if(draw)d.draw=draw;d.nv=1};
 set('doctor',()=>G.f.docHere?['village',25,17,'left']:['hosp0',5,4,'down']);
 set('nurse',()=>['hosp0',10,10,'down']);
 [['patient1',11,'#9a9a9a'],['patient2',14,'#3a2a20'],['patient3',16,'#8a5a3a'],['patient4',18,'#2b1d14']].forEach(([id,bx,hair])=>set(id,()=>['hosp0',bx,5,'down'],headOnPillow(hair,8,-10.9)));
 set('drissER',()=>G.f.drissInER?['hosp0',3,5,'down']:null,headOnPillow('#e8e8e8',8,-10.9));
 set('fatimaER',()=>G.f.drissInER?['hosp0',4,5,'left']:null);
 set('st_nurseT',()=>['hosp0',15,5,'down']);set('st_mnurse',()=>['hosp0',13,11,'left']);set('st_para',()=>['hosp0',8,13,'right']);
 set('st_docF',()=>['hosp1',19,11,'down']);
 [['pr_icu1',2,'#9a9a9a'],['pr_icu2',5,'#2b1d14'],['pr_icu3',8,'#5a3a2a']].forEach(([id,bx,hair])=>set(id,()=>['hosp1',bx,16,'down'],headOnPillow(hair,8,-10.9)));
 /* Ammi Driss's week in intensive care: he takes the first bed, Lalla Fatima sits beside him by day */
 const icu=()=>G.f.drissICU&&!G.f.drissDied;
 {const d=NPCDEFS.find(n=>n.id==='pr_icu1');if(d){const a=d.at;d.at=()=>icu()?null:a()}}
 set('drissICU',()=>icu()?['hosp1',2,16,'down']:null,headOnPillow('#e8e8e8',8,-10.9));
 set('fatimaICU',()=>icu()&&drissDay()?['hosp1',1,17,'up']:null)}
