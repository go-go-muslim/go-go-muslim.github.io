/* src/world/souk-hospital.js
   Two new places west of the quarter:
   - the Souk & Hospital square: the weekly market (Souk al-Had, every Sunday: vegetables, fruit,
     meat, poultry, spices, bread); on the other days the stalls are covered and the square is quiet;
   - the hospital: ground floor + 2 floors, with at least 6 rooms on each floor, stairs between
     them. Ground: emergency, 2 consultation rooms, radiology, pharmacy, laboratory, waiting room
     and the reception. 1st floor: patient rooms 101-108. 2nd floor: 2 operating theatres,
     intensive care, recovery and rooms 201-204. Made to host future stories (visiting the sick...).
   (All files share one scope and load in the order of src/manifest.json.) */
const SOUK_DAY=0;                                   /* Sunday: Souk al-Had */
/* stalls: 2 tiles wide (x, x+1) on row y; the seller stands at x+2 */
const SOUK={stalls:[{kind:'veg',x:3,y:10,who:'veg'},{kind:'fruit',x:8,y:10,who:'fruit'},{kind:'bread',x:13,y:10,who:'bread'},{kind:'spice',x:18,y:10,who:'spice'},
 {kind:'meat',x:3,y:13,who:'meat'},{kind:'poultry',x:8,y:13,who:'poultry'},{kind:'veg',x:13,y:13,who:'veg2'}]};
const soukOpen=()=>G&&gameNow().getDay()===SOUK_DAY;
const hcv=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x);return c};

/* ---------- pictures (2 pixels per game pixel) ---------- */
function stallPic(kind,open){return hcv(64,64,x=>{const O='#2b2135';
 /* poles and awning */
 x.fillStyle='#6b4a2f';x.fillRect(4,14,4,48);x.fillRect(56,14,4,48);
 const aw={veg:['#2f8a4f','#f4f1e6'],fruit:['#e0802c','#f4f1e6'],bread:['#b0673a','#f3e2c2'],meat:['#b02a2a','#f4f1e6'],poultry:['#c8a23a','#f4f1e6'],spice:['#7a3a8a','#f4e6c2']}[kind]||['#888','#eee'];
 for(let i=0;i<8;i++){x.fillStyle=i%2?aw[1]:aw[0];x.fillRect(i*8,4,8,12)}x.fillStyle=O;x.fillRect(0,16,64,1.5);
 for(let i=0;i<8;i++){x.fillStyle=i%2?aw[1]:aw[0];x.beginPath();x.arc(i*8+4,16,4,0,Math.PI);x.fill()}
 /* counter */
 x.fillStyle=O;x.fillRect(2,40,60,22);x.fillStyle='#8a6440';x.fillRect(3,41,58,20);x.fillStyle='#6b4a2f';for(let i=6;i<60;i+=9)x.fillRect(i,42,1,18);
 if(!open){x.fillStyle='#8c8f86';x.fillRect(3,28,58,16);x.fillStyle='#6f7269';for(let i=6;i<60;i+=8)x.fillRect(i,28,1,16);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(3,40,58,4);return}
 const pile=(cx,cy,col,n=7,r=3.2)=>{for(let i=0;i<n;i++){const a=i*2.4,d=i<1?0:i<4?4:7;x.fillStyle=O;x.beginPath();x.arc(cx+Math.cos(a)*d,cy-Math.abs(Math.sin(a))*d*.5,r+.7,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(cx+Math.cos(a)*d,cy-Math.abs(Math.sin(a))*d*.5,r,0,7);x.fill()}};
 if(kind==='veg'){pile(14,38,'#d8352a');pile(32,38,'#e9e2c0',7,3);pile(50,38,'#3f9a3a',6,3.2);x.fillStyle='#f08a24';for(let i=0;i<5;i++)x.fillRect(42+i*3,30,2,8)}
 if(kind==='fruit'){pile(14,38,'#f29a1d');pile(32,38,'#f2c94c');pile(50,38,'#8fc04a')}
 if(kind==='bread'){for(let i=0;i<5;i++){x.fillStyle=O;x.beginPath();x.ellipse(10+i*11,36,6,3.6,0,0,7);x.fill();x.fillStyle='#d9a25c';x.beginPath();x.ellipse(10+i*11,35.6,5.2,3,0,0,7);x.fill()}x.fillStyle='#e8c070';for(let i=0;i<4;i++)x.fillRect(12+i*12,25,8,8)}
 if(kind==='meat'){x.fillStyle='#4a4a4a';x.fillRect(6,18,52,1.4);for(let i=0;i<4;i++){x.fillStyle='#8a8a8a';x.fillRect(12+i*12,19,1,4);x.fillStyle=O;x.beginPath();x.ellipse(12.5+i*12,30,5,8,0,0,7);x.fill();x.fillStyle='#c23a3a';x.beginPath();x.ellipse(12.5+i*12,30,4.2,7.2,0,0,7);x.fill();x.fillStyle='#f2e2d2';x.fillRect(11+i*12,26,3,2)}
  x.fillStyle='#f4f1e6';x.fillRect(22,40,20,7);x.fillStyle='#2f7f4f';x.font='bold 6px sans-serif';x.textAlign='center';x.fillText('حلال',32,46)}
 if(kind==='poultry'){x.fillStyle='#b9a07a';x.fillRect(8,24,48,16);x.strokeStyle='#6b4a2f';x.lineWidth=1;for(let i=8;i<=56;i+=4){x.beginPath();x.moveTo(i,24);x.lineTo(i,40);x.stroke()}x.fillStyle='#fff';for(const cx of [18,32,46]){x.beginPath();x.ellipse(cx,33,4,3,0,0,7);x.fill();x.fillStyle='#d33';x.fillRect(cx+2,28,2,2);x.fillStyle='#fff'}}
 if(kind==='spice'){const cols=['#c8401e','#e0a020','#7a8a2a','#8a4a2a','#d8c040','#b03050'];for(let i=0;i<6;i++){x.fillStyle=O;x.beginPath();x.moveTo(6+i*9,40);x.lineTo(10.5+i*9,29);x.lineTo(15+i*9,40);x.closePath();x.fill();x.fillStyle=cols[i];x.beginPath();x.moveTo(7+i*9,40);x.lineTo(10.5+i*9,30.5);x.lineTo(14+i*9,40);x.closePath();x.fill()}}})}
function hospitalFacade(){return hcv(384,196,x=>{const O='#2b2135';
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(10,186,370,10);
 x.fillStyle=O;x.fillRect(8,22,368,170);x.fillStyle='#f3f6f4';x.fillRect(10,24,364,166);
 x.fillStyle='#dfe8e4';for(const y of [80,136])x.fillRect(10,y,364,4);
 x.fillStyle='#2f8a6a';x.fillRect(8,14,368,10);x.fillStyle='#e6f2ec';x.fillRect(8,14,368,2);
 /* windows: 3 storeys */
 for(const y of [36,92,146])for(let i=0;i<9;i++){const wx=22+i*40;if(y===146&&i>=3&&i<=5)continue;x.fillStyle=O;x.fillRect(wx,y,26,28);x.fillStyle='#8fc6e8';x.fillRect(wx+2,y+2,22,24);x.fillStyle='#d6ecf8';x.fillRect(wx+2,y+2,22,6);x.fillStyle=O;x.fillRect(wx+12,y+2,1.5,24)}
 /* entrance with a canopy */
 x.fillStyle=O;x.fillRect(146,138,92,54);x.fillStyle='#bfe0f0';x.fillRect(150,148,84,44);x.fillStyle='#8fb8cc';x.fillRect(191,148,2,44);
 x.fillStyle='#2f8a6a';x.fillRect(138,132,108,10);x.fillStyle=O;x.fillRect(138,142,108,2);
 /* the sign: a red crescent and the name */
 x.fillStyle='#fff';x.fillRect(132,96,120,30);x.strokeStyle=O;x.lineWidth=2;x.strokeRect(132,96,120,30);
 x.fillStyle='#d32f2f';x.beginPath();x.arc(150,111,9,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(154,108,8,0,7);x.fill();
 x.fillStyle='#1f3a5a';x.font='bold 15px sans-serif';x.textAlign='center';x.fillText('مستشفى',206,110);x.font='bold 9px sans-serif';x.fillText('HÔPITAL · HOSPITAL',206,122)})}
function ambulancePic(){return hcv(72,44,x=>{const O='#2b2135';x.fillStyle='rgba(0,0,0,.2)';x.fillRect(4,38,66,5);
 x.fillStyle=O;x.fillRect(2,8,66,30);x.fillStyle='#fbfbf8';x.fillRect(4,10,62,26);x.fillStyle='#8fc6e8';x.fillRect(50,13,14,10);
 x.fillStyle='#d32f2f';x.fillRect(4,26,62,4);x.fillRect(22,13,12,4);x.fillRect(26,9,4,12);x.fillStyle='#3a7ad8';x.fillRect(30,4,8,5);
 for(const wx of [16,54]){x.fillStyle=O;x.beginPath();x.arc(wx,38,6,0,7);x.fill();x.fillStyle='#888';x.beginPath();x.arc(wx,38,2.5,0,7);x.fill()}})}
function tvPic(on){return hcv(40,36,x=>{const O='#2b2135';x.fillStyle='#6b4a2f';x.fillRect(4,26,32,8);x.fillStyle=O;x.fillRect(2,2,36,24);x.fillStyle=on?'#4a8ad0':'#1b2230';x.fillRect(4,4,32,20);
 if(on){x.fillStyle='#e8eef8';x.fillRect(6,18,28,4);x.fillStyle='#d24';x.fillRect(6,18,8,4)}else{x.fillStyle='rgba(255,255,255,.12)';x.fillRect(6,6,10,3)}x.fillStyle=O;x.fillRect(18,26,4,2)})}

/* ---------- the square ---------- */
{const m=mk('souk',30,16,'z',{name:'Souk & Hospital',enc:false});m.outdoor=true;border(m,'T');
 rect(m,1,6,28,1,':');rect(m,14,7,16,2,':');rect(m,7,1,1,5,'H');rect(m,1,1,12,5,'H');set(m,7,5,'D');
 rect(m,14,3,3,1,'H');                                                  /* the ambulance */
 warp(m,29,7,'quarter',1,9,'right');warp(m,29,8,'quarter',1,10,'right');set(m,29,7,':');set(m,29,8,':');
 warp(m,7,5,'hosp0',15,12,'up');
 m.extra=[{sp:'hospitalFacade',x:7*16+8,y:6*16-1,w:192,h:98},{sp:'ambulance',x:15*16+8,y:4*16+6,w:36,h:22}];
 m.signs={'27,5':`SOUK AL-HAD — the weekly market, every Sunday: vegetables, fruit, meat, poultry, spices and bread.`,'13,5':`HOSPITAL — Emergency open day and night. Visiting the sick: every afternoon.`};
 set(m,27,5,'P');set(m,13,5,'P');
 /* the stalls: two rows; each stall takes 2 tiles, the seller stands at its right */
 SOUK.stalls.forEach(s=>{rect(m,s.x,s.y,2,1,'H')});
 /* the quarter's road now leads west to the square */
 const q=MAPS.quarter;set(q,0,9,':');set(q,0,10,':');warp(q,0,9,'souk',28,7,'left');warp(q,0,10,'souk',28,8,'left')}

/* ---------- the hospital: three painted floors ---------- */
/* rooms are 5x5 (top) and 5x3 (bottom), on both sides of a corridor (rows 7-8); stairs at the east end */
const HROOMS={hosp0:{top:['emergency','consult','consult2','xray'],bot:['pharmacy','lobby','lab','waiting'],name:'Hospital — ground floor'},
 hosp1:{top:['101','102','103','104'],bot:['105','106','107','108'],name:'Hospital — 1st floor'},
 hosp2:{top:['surgery','surgery2','icu','recovery'],bot:['201','202','203','204'],name:'Hospital — 2nd floor'}};
const HLABEL={emergency:`Emergency`,consult:`Consultation 1`,consult2:`Consultation 2`,xray:`Radiology (X-rays)`,pharmacy:`Pharmacy`,lobby:`Reception`,lab:`Laboratory`,waiting:`Waiting room`,surgery:`Operating theatre 1`,surgery2:`Operating theatre 2`,icu:`Intensive care`,recovery:`Recovery room`};
const HX=[1,7,13,19];                                  /* left edge of each room */
function hospGrid(id){const R=HROOMS[id],w=27,h=14,t=[];for(let y=0;y<h;y++){t.push([]);for(let x=0;x<w;x++)t[y].push('#')}
 const open=(x,y)=>{t[y][x]='.'};
 for(let y=7;y<=8;y++)for(let x=1;x<=26;x++)open(x,y);
 HX.forEach((x0,i)=>{for(let y=1;y<=5;y++)for(let x=x0;x<x0+5;x++)open(x,y);open(x0+2,6);
  for(let y=10;y<=12;y++)for(let x=x0;x<x0+5;x++)open(x,y);open(x0+2,9);
  const furn=(k,top)=>{const y0=top?1:10,y1=top?5:12;
   const bed=x=>{t[y0][x]='#';t[y0+1][x]='#'};
   if(/^\d+$/.test(k)||k==='icu'||k==='recovery'){bed(x0);bed(x0+4)}
   else if(k==='emergency'){bed(x0);bed(x0+4);t[y1][x0]='#'}
   else if(k==='consult'||k==='consult2'){t[y0][x0+3]='#';t[y0][x0+4]='#';bed(x0)}
   else if(k==='xray'){t[y0][x0]='#';t[y0][x0+1]='#';t[y0+1][x0]='#';t[y0+1][x0+1]='#';t[y0][x0+4]='#'}
   else if(k==='surgery'||k==='surgery2'){t[y0+1][x0+2]='#';t[y0+2][x0+2]='#';t[y0][x0+4]='#'}
   else if(k==='pharmacy'){for(let x=x0;x<x0+5;x++)t[y1][x]='#';t[y0][x0+4]='#'}
   else if(k==='lab'){t[y0+1][x0]='#';t[y0+1][x0+1]='#';t[y0+1][x0+3]='#';t[y0+1][x0+4]='#'}
   else if(k==='waiting'){t[y1][x0]='#';t[y1][x0+1]='#';t[y1][x0+3]='#';t[y1][x0+4]='#'}};
  furn(R.top[i],1);furn(R.bot[i],0)});
 if(id==='hosp0'){for(let x=13;x<18;x++)t[9][x]='.';t[11][13]='#';t[11][14]='#';t[13][15]='x'}   /* open lobby, reception desk, the way out */
 /* stairs: up at (26,7), down at (26,8) */
 if(id==='hosp2')t[7][26]='#';if(id==='hosp0')t[8][26]='#';
 return t}
function hospPaint(id){const t=hospGrid(id),R=HROOMS[id],W=27*32,Hh=14*32;return hcv(W,Hh,x=>{const O='#2b2135';
 for(let y=0;y<14;y++)for(let X=0;X<27;X++){const c=t[y][X],px=X*32,py=y*32,room=y<=5||y>=10;
  if(c==='#'&&!(room&&y>0&&y<13&&X>0&&X<26&&!HX.every(x0=>X<x0||X>x0+4))){x.fillStyle='#c9d8d2';x.fillRect(px,py,32,32);x.fillStyle='#e7efec';x.fillRect(px,py,32,22);x.fillStyle='#b3c4be';x.fillRect(px,py+28,32,4)}
  else{x.fillStyle=room?'#eef3ef':'#dbe5e8';x.fillRect(px,py,32,32);x.fillStyle=room?'#e1e9e3':'#cfdade';x.fillRect(px,py,32,1);x.fillRect(px,py,1,32);if(!room&&(X+y)%2===0){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(px+4,py+4,24,24)}}}
 /* a green stripe along the corridor, and the stairs */
 x.fillStyle='#7fbf9f';x.fillRect(32,7*32-3,25*32,3);x.fillRect(32,9*32,25*32,3);
 for(let i=0;i<8;i++){x.fillStyle=i%2?'#b8c4c0':'#d4ddd9';x.fillRect(25*32+i*8,7*32,8,64)}x.fillStyle=O;x.font='bold 18px sans-serif';x.textAlign='center';
 if(id!=='hosp2')x.fillText('▲',26*32+16,7*32+22);if(id!=='hosp0')x.fillText('▼',26*32+16,8*32+24);
 /* furniture */
 const bed=(X,Y)=>{const px=X*32,py=Y*32;x.fillStyle='#7a8a96';x.fillRect(px+3,py+2,26,60);x.fillStyle='#fbfbf8';x.fillRect(px+5,py+4,22,56);x.fillStyle='#ffffff';x.fillRect(px+7,py+6,18,10);x.fillStyle='#8fbfdf';x.fillRect(px+5,py+24,22,36);x.fillStyle='#6fa3c8';x.fillRect(px+5,py+24,22,3)};
 const desk=(X,Y,w)=>{x.fillStyle='#6b4a2f';x.fillRect(X*32+2,Y*32+6,w*32-4,22);x.fillStyle='#8a6440';x.fillRect(X*32+2,Y*32+6,w*32-4,5);x.fillStyle='#3a4a5a';x.fillRect(X*32+8,Y*32+1,14,9)};
 const shelf=(X,Y,w)=>{x.fillStyle='#8a6440';x.fillRect(X*32,Y*32+4,w*32,26);const cols=['#e05a4a','#4a9ae0','#f0c040','#5ac08a','#c06ae0'];for(let i=0;i<w*6;i++){x.fillStyle=cols[i%5];x.fillRect(X*32+3+i*5,Y*32+7+(i%2)*11,4,8)}};
 const machine=(X,Y,w,h,col)=>{x.fillStyle=O;x.fillRect(X*32+1,Y*32+1,w*32-2,h*32-2);x.fillStyle=col;x.fillRect(X*32+3,Y*32+3,w*32-6,h*32-6)};
 const chairs=(X,Y,n)=>{for(let i=0;i<n;i++){x.fillStyle='#3a6fb0';x.fillRect(X*32+i*16+2,Y*32+10,12,14);x.fillStyle='#2a5590';x.fillRect(X*32+i*16+2,Y*32+6,12,5)}};
 HX.forEach((x0,i)=>{for(const [k,top] of [[R.top[i],1],[R.bot[i],0]]){const y0=top?1:10,y1=top?5:12;
  if(/^\d+$/.test(k)||k==='icu'||k==='recovery'){bed(x0,y0);bed(x0+4,y0);if(k==='icu')for(const bx of [x0+1,x0+3]){machine(bx,y0,1,1,'#2a3a4a');x.fillStyle='#4f4';x.fillRect(bx*32+6,y0*32+14,20,1.5)}else{x.fillStyle='#d9e4ef';x.fillRect((x0+1)*32+6,y0*32+4,4,40);x.fillRect((x0+3)*32+22,y0*32+4,4,40)}}
  else if(k==='emergency'){bed(x0,y0);bed(x0+4,y0);machine(x0,y1,1,1,'#d9e4ef');x.fillStyle='#d32f2f';x.fillRect(x0*32+12,y1*32+8,8,16);x.fillRect(x0*32+8,y1*32+12,16,8)}
  else if(k==='consult'||k==='consult2'){desk(x0+3,y0,2);bed(x0,y0)}
  else if(k==='xray'){machine(x0,y0,2,2,'#c9d2da');x.fillStyle='#6a7a8a';x.fillRect(x0*32+20,y0*32+18,24,24);machine(x0+4,y0,1,1,'#2a3a4a')}
  else if(k==='surgery'||k==='surgery2'){machine(x0+2,y0+1,1,2,'#9ad0c0');x.fillStyle='rgba(255,250,210,.7)';x.beginPath();x.arc((x0+2)*32+16,(y0+1)*32+28,26,0,7);x.fill();machine(x0+4,y0,1,1,'#2a3a4a');x.fillStyle='#4f4';x.fillRect((x0+4)*32+6,y0*32+14,20,1.5)}
  else if(k==='pharmacy'){shelf(x0,y1,5);desk(x0+4,y0,1)}
  else if(k==='lab'){for(const bx of [x0,x0+3]){machine(bx,y0+1,2,1,'#e6eef2');x.fillStyle='#4a5a6a';x.fillRect(bx*32+10,(y0+1)*32+4,6,14);x.fillStyle='#8ad';x.fillRect(bx*32+36,(y0+1)*32+10,8,10)}}
  else if(k==='waiting'){chairs(x0,y1,4);chairs(x0+3,y1,4);x.fillStyle='#3a8a4a';x.beginPath();x.arc((x0+2)*32+16,y0*32+16,10,0,7);x.fill()}
  else if(k==='lobby'){x.fillStyle='#6b4a2f';x.fillRect(13*32+2,11*32+4,62,24);x.fillStyle='#8a6440';x.fillRect(13*32+2,11*32+4,62,6);x.fillStyle='#d8e8f0';x.fillRect(15*32,13*32,32,32)}
  /* the door plate: number or a small icon */
  const dx=(x0+2)*32,dy=top?6*32:9*32;x.fillStyle='#ffffff';x.fillRect(dx-22,dy+(top?2:22),12,9);x.strokeStyle=O;x.lineWidth=1;x.strokeRect(dx-22,dy+(top?2:22),12,9);
  x.fillStyle='#1f3a5a';x.font='bold 7px sans-serif';x.textAlign='center';x.fillText(/^\d+$/.test(k)?k:{emergency:'+',consult:'C1',consult2:'C2',xray:'X',pharmacy:'Rx',lobby:'i',lab:'Lab',waiting:'…',surgery:'B1',surgery2:'B2',icu:'ICU',recovery:'R'}[k],dx-16,dy+(top?9:29))}})})}
for(const id of ['hosp0','hosp1','hosp2']){const t=hospGrid(id),m=mk(id,27,14,'.',{name:HROOMS[id].name,enc:false});m.t=t;m.paint={img:id,sx:0,sy:0};
 IMG[id]=hospPaint(id);m.signs={};
 HX.forEach((x0,i)=>{const lab=k=>/^\d+$/.test(k)?'Room '+k:HLABEL[k];m.signs[(x0+1)+',6']=lab(HROOMS[id].top[i]);m.signs[(x0+1)+',9']=lab(HROOMS[id].bot[i])});
 if(id!=='hosp2')warp(m,26,7,id==='hosp0'?'hosp1':'hosp2',25,7,'left');
 if(id!=='hosp0')warp(m,26,8,id==='hosp2'?'hosp1':'hosp0',25,8,'left')}
warp(MAPS.hosp0,15,13,'souk',7,6,'down');
REGIONS.push(['Souk & Hospital',['souk','hosp0','hosp1','hosp2'],['souk',27,7,'left']]);
ARTP.then(()=>{SP.hospitalFacade=hospitalFacade();SP.ambulance=ambulancePic();SP.stallOpen={};SP.stallShut={};for(const k of ['veg','fruit','bread','meat','poultry','spice']){SP.stallOpen[k]=stallPic(k,1);SP.stallShut[k]=stallPic(k,0)}SP.tvOff=tvPic(0);SP.tvOn=tvPic(1)});
