/* src/world/kitchen.js
   The kitchen of Hamza's house, through a doorway in the right wall of the living room: counters,
   a sink under the window, the stove with a tagine and a teapot, the fridge, spice shelves, a low
   round table (mida) with poufs, a broom and a bin. Mom cooks here before lunch and dinner.
   Also the new television in the living room (a flat screen on a wooden cabinet).
   (All files share one scope and load in the order of src/manifest.json.) */
function kitchenPaint(){return hcv(320,256,x=>{const O='#2b2135';
 /* wall, zellige band, floor */
 x.fillStyle='#efe2c8';x.fillRect(0,0,320,80);
 for(let i=0;i<20;i++){const px=i*16;x.fillStyle=i%2?'#2f7d6b':'#f4f1e8';x.fillRect(px,62,16,14);x.fillStyle=i%2?'#f4f1e8':'#2a5a9a';x.beginPath();x.moveTo(px+8,63);x.lineTo(px+15,69);x.lineTo(px+8,75);x.lineTo(px+1,69);x.fill()}
 x.fillStyle='#8a5a3a';x.fillRect(0,76,320,4);
 for(let ty=80;ty<256;ty+=16)for(let tx=0;tx<320;tx+=16){x.fillStyle=((tx+ty)/16)%2?'#c9734f':'#bf6a48';x.fillRect(tx,ty,16,16);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(tx,ty+15,16,1);x.fillRect(tx+15,ty,1,16)}
 /* walls around */
 x.fillStyle='#d9c6a2';x.fillRect(0,0,12,256);x.fillRect(308,0,12,256);x.fillRect(0,240,320,16);x.fillStyle='#b89c74';x.fillRect(10,80,2,160);x.fillRect(308,80,2,160);x.fillRect(0,238,320,2);
 /* the doorway to the living room (left wall) */
 x.fillStyle='#6b4a2f';x.fillRect(0,150,14,60);x.fillStyle='#3a2a20';x.fillRect(0,154,10,52);
 /* window above the sink */
 x.fillStyle='#8a5a3a';x.fillRect(78,8,68,44);const sk=x.createLinearGradient(0,12,0,48);sk.addColorStop(0,'#8ecbf0');sk.addColorStop(1,'#d8f0ff');x.fillStyle=sk;x.fillRect(82,12,60,36);
 x.fillStyle='#8a5a3a';x.fillRect(110,12,4,36);x.fillRect(82,28,60,3);x.fillStyle='#4f8a3a';x.beginPath();x.arc(96,44,6,Math.PI,0);x.fill();
 /* spice shelves */
 x.fillStyle='#8a5a3a';x.fillRect(18,22,48,4);x.fillRect(18,42,48,4);
 for(let i=0;i<5;i++)for(const sy of [12,32]){x.fillStyle=['#d9a441','#b8452e','#6b8a3a','#c8732a','#7a4a2a'][(i+sy)%5];x.fillRect(21+i*9,sy,6,10);x.fillStyle='#e9e4d8';x.fillRect(21+i*9,sy,6,2)}
 /* counters */
 x.fillStyle=O;x.fillRect(14,70,240,34);x.fillStyle='#a8744a';x.fillRect(15,74,238,29);x.fillStyle='#d9c6a2';x.fillRect(14,68,240,8);
 for(let i=0;i<7;i++){x.fillStyle='#93633e';x.fillRect(20+i*33,80,29,20);x.fillStyle='#e0c08a';x.fillRect(32+i*33,88,5,2)}
 /* sink with tap */
 x.fillStyle='#9aa4ad';x.fillRect(90,66,40,10);x.fillStyle='#6d7780';x.fillRect(94,68,32,6);x.fillStyle='#b8c2cc';x.fillRect(108,56,4,12);x.fillRect(108,56,10,3);
 /* stove with a tagine and a teapot */
 x.fillStyle='#e9e4d8';x.fillRect(158,62,64,16);x.fillStyle='#2b2b30';for(const bx of [168,190,210])x.fillRect(bx,66,10,4);
 x.fillStyle='#b8573a';x.beginPath();x.moveTo(166,66);x.lineTo(184,66);x.lineTo(175,44);x.closePath();x.fill();x.fillStyle='#8a3f2a';x.fillRect(162,64,26,4);x.fillStyle='#e0c08a';x.fillRect(173,42,4,4);
 x.fillStyle='#c9cdd2';x.beginPath();x.ellipse(210,58,8,7,0,0,7);x.fill();x.fillRect(216,54,8,2);x.fillStyle='#9aa0a8';x.fillRect(207,49,6,3);
 /* fridge */
 x.fillStyle=O;x.fillRect(258,14,44,92);x.fillStyle='#f2f4f6';x.fillRect(260,16,40,88);x.fillStyle='#d5dade';x.fillRect(260,48,40,2);x.fillStyle='#9aa0a8';x.fillRect(294,26,3,14);x.fillRect(294,58,3,18);
 /* low round table (mida), poufs, a tea tray */
 x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(160,180,40,12,0,0,7);x.fill();
 x.fillStyle=O;x.beginPath();x.ellipse(160,166,38,20,0,0,7);x.fill();x.fillStyle='#9a6a40';x.beginPath();x.ellipse(160,164,36,18,0,0,7);x.fill();
 x.fillStyle='#d9a441';x.beginPath();x.ellipse(160,162,16,8,0,0,7);x.fill();x.fillStyle='#c9cdd2';x.beginPath();x.ellipse(160,158,5,5,0,0,7);x.fill();
 for(const [gx,gy] of [[150,162],[170,162],[160,168]]){x.fillStyle='rgba(120,200,120,.7)';x.fillRect(gx-2,gy-3,4,5)}
 for(const [px,py] of [[112,166],[208,166],[160,204]]){x.fillStyle=O;x.beginPath();x.ellipse(px,py,11,7,0,0,7);x.fill();x.fillStyle='#b8452e';x.beginPath();x.ellipse(px,py-1,10,6,0,0,7);x.fill();x.fillStyle='#e0c08a';x.fillRect(px-6,py-2,12,1)}
 /* a hanging rug of colour on the right wall */
 x.fillStyle='#8a3a2a';x.fillRect(296,130,10,60);x.fillStyle='#d9a441';for(let i=0;i<5;i++)x.fillRect(298,136+i*11,6,3)})}
{const m=mk('kitchen',10,8,'#',{name:"Hamza's kitchen",enc:false,outdoor:false});
 m.t=['##########','##########','#........#','#........#','#..####..#','D..####..#','#........#','##########'].map(r=>r.split(''));
 m.paint={img:'kitchen',sx:0,sy:0};m.signs={};
 warp(m,0,5,'home',9,6,'left');
 const h=MAPS.home;h.t[6][10]='D';warp(h,10,6,'kitchen',1,5,'right')}
/* the doorway drawn on the living-room wall */
function kitchenDoorPic(){return hcv(32,56,x=>{x.fillStyle='#6b4a2f';x.fillRect(4,0,24,56);x.fillStyle='#3a2a20';x.fillRect(8,6,16,50);
 x.fillStyle='#2f7d6b';for(let i=0;i<6;i++)x.fillRect(4+(i%2)*20,6+i*8,4,4);x.fillStyle='#c9734f';x.fillRect(8,50,16,6);x.fillStyle='#efe2c8';x.fillRect(10,22,4,4)})}
ARTP.then(()=>{IMG.kitchen=kitchenPaint();SP.kitchenDoor=kitchenDoorPic();const h=MAPS.home;(h.extra=h.extra||[]).push({sp:'kitchenDoor',x:10*16+8,y:7*16,w:16,h:28});h.objs=null;h.pre=null});
/* things to use in the kitchen (Mom's chores look here first: choreAt) */
const KOBJ=[['kSink',3,1,`The sink. The dishes are clean and shining.`],['kStove',5,1,`The tagine is simmering. It smells of cumin and preserved lemon!`],['kFridge',8,1,`The fridge: milk, butter, olives, and Mom's mint for the tea.`],
 ['kTable',4,4,`The mida, the round table where the family eats together.`],['kBroom',8,6,`A broom, leaning in the corner.`],['kBin',1,6,`The kitchen bin.`]];
function drawBroom(x,y){g.fillStyle='#8a5a3a';g.fillRect(x+9,y-10,1.6,20);g.fillStyle='#d9a441';g.beginPath();g.moveTo(x+6,y+14);g.lineTo(x+13,y+14);g.lineTo(x+11,y+8);g.lineTo(x+8,y+8);g.fill()}
function drawBin(x,y){g.fillStyle='#2b2135';g.fillRect(x+4,y+3,9,12);g.fillStyle='#6b8a9a';g.fillRect(x+5,y+4,7,10);g.fillStyle='#4a6a7a';g.fillRect(x+3,y+2,11,2)}
for(const [id,x,y,line] of KOBJ)N(id,{still:1,draw:id==='kBroom'?drawBroom:id==='kBin'?drawBin:()=>{},at:()=>['kitchen',x,y,'down'],talk:async()=>{if(typeof choreAt==='function'&&await choreAt(id))return;await say(line)}});
/* Mom cooks in the kitchen before lunch and before dinner */
{const d=NPCDEFS.find(n=>n.id==='mom'),at0=d.at;d.at=()=>{const o=at0();if(!o||o[0]!=='home'||G.gm==null||G.ch<1||G.ch>4)return o;
 const t=G.gm;if((t>=690&&t<780)||(t>=1080&&t<1170))return['kitchen',6,2,'up'];return o}}
/* the new television: a flat screen on a wooden cabinet */
{const tv=NPCDEFS.find(n=>n.id==='tv');if(tv)tv.draw=(x,y)=>{const O='#2b2135';
 g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x-4,y+14,24,2);
 g.fillStyle=O;g.fillRect(x-4,y+6,24,9);g.fillStyle='#8a5a3a';g.fillRect(x-3,y+7,22,7);g.fillStyle='#6b4a2f';g.fillRect(x+7,y+8,1,5);g.fillStyle='#e0c08a';g.fillRect(x+2,y+10,2,1);g.fillRect(x+12,y+10,2,1);
 g.fillStyle=O;g.fillRect(x+6,y+4,4,3);g.fillRect(x-3,y-9,22,14);
 if(G.f.tvOn){const gr=g.createLinearGradient(0,y-8,0,y+4);gr.addColorStop(0,'#1f4f8a');gr.addColorStop(1,'#0f2a4a');g.fillStyle=gr;g.fillRect(x-2,y-8,20,12);g.fillStyle='#ffcf4a';g.beginPath();g.arc(x+12,y-3,3,0,7);g.fill();g.fillStyle='#d32f2f';g.fillRect(x-2,y+1,20,2)}
 else{g.fillStyle='#22262e';g.fillRect(x-2,y-8,20,12);g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(x+2,y-8);g.lineTo(x+8,y-8);g.lineTo(x+1,y+3);g.lineTo(x-2,y+3);g.fill()}
 g.fillStyle='#3a6a3a';g.beginPath();g.arc(x+19,y+3,3,0,7);g.fill();g.fillStyle='#b8573a';g.fillRect(x+17,y+4,4,3)}}
