/* src/features/imam-lessons/scenes.js
   Lesson scenes: the Imam's portrait and Hamza's notebook.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   SCENES — the Imam speaks (portrait), Hamza answers (notebook)
   ===================================================================== */
function lantern(x,t,ph){const a=Math.sin(t/950+ph)*.07;g.save();g.translate(x,0);g.rotate(a);
 g.strokeStyle='#7a5a2a';g.lineWidth=.6;g.beginPath();g.moveTo(0,0);g.lineTo(0,11);g.stroke();
 const gl=g.createRadialGradient(0,21,1,0,21,16);gl.addColorStop(0,'rgba(255,214,120,.45)');gl.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=gl;g.beginPath();g.arc(0,21,16,0,7);g.fill();
 g.fillStyle='#b8892e';g.beginPath();g.moveTo(-4,14);g.lineTo(0,10);g.lineTo(4,14);g.fill();
 g.fillStyle='#ffe1a0';g.beginPath();g.moveTo(-4.5,14);g.lineTo(4.5,14);g.lineTo(3.5,27);g.lineTo(-3.5,27);g.fill();
 g.strokeStyle='#9a6e22';g.lineWidth=.7;for(const k of [-1.5,1.5]){g.beginPath();g.moveTo(k*1.4,14);g.lineTo(k*1.1,27);g.stroke()}
 g.fillStyle='#b8892e';g.fillRect(-4.6,13.4,9.2,1.4);g.fillRect(-3.8,26.6,7.6,1.4);g.beginPath();g.moveTo(-2,28);g.lineTo(0,32);g.lineTo(2,28);g.fill();g.restore()}
function mosqueBack(t){const gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,'#f3e8d0');gr.addColorStop(1,'#e2cfa8');g.fillStyle=gr;g.fillRect(0,0,160,144);
 /* mihrab: alfiz frame + horseshoe arch with lobes */
 g.fillStyle='#e8d6ae';g.fillRect(30,2,100,84);g.strokeStyle='#c9a24a';g.lineWidth=1;g.strokeRect(31,3,98,82);
 g.fillStyle='rgba(160,120,60,.25)';for(let y=6;y<84;y+=4)for(let x=33+(y%8?2:0);x<128;x+=4)g.fillRect(x,y,1,1);
 const arch=()=>{g.beginPath();g.moveTo(46,86);g.lineTo(46,42);g.arc(80,38,34.4,Math.PI*1.04+.0,Math.PI*1.96+.0,false);g.lineTo(114,86);g.closePath()};
 arch();const ag=g.createLinearGradient(0,4,0,86);ag.addColorStop(0,'#174a3d');ag.addColorStop(1,'#0f342b');g.fillStyle=ag;g.fill();
 g.strokeStyle='#d4af37';g.lineWidth=1.4;arch();g.stroke();
 for(let i=0;i<9;i++){const a=Math.PI*(1.08+i*.105),px=80+Math.cos(a)*34.4,py=38+Math.sin(a)*34.4;g.fillStyle='#e8d6ae';g.beginPath();g.arc(px,py,3.1,0,7);g.fill();g.strokeStyle='#d4af37';g.lineWidth=.6;g.beginPath();g.arc(px,py,3.1,0,7);g.stroke()}
 /* zellige dado */
 g.fillStyle='#1f5a52';g.fillRect(0,84,160,60);g.fillStyle='#c9a24a';g.fillRect(0,83,160,1.3);
 for(let x=0;x<164;x+=8){g.fillStyle='#f4ead6';g.beginPath();g.moveTo(x+4,86);g.lineTo(x+8,90);g.lineTo(x+4,94);g.lineTo(x,90);g.fill();g.fillStyle='#2f7d9a';g.fillRect(x+3.2,89.2,1.6,1.6)}
 lantern(15,t,0);lantern(145,t,1.7)}
function imamBust(t,st){const talk=typing&&st.mode==='imam',cx=80;
 /* shoulders + djellaba */
 const dj='#f1ece2',djd='#d3cbbd';
 g.fillStyle=djd;g.beginPath();g.moveTo(24,100);g.quadraticCurveTo(28,72,52,66);g.lineTo(108,66);g.quadraticCurveTo(132,72,136,100);g.fill();
 const bg=g.createLinearGradient(30,0,130,0);bg.addColorStop(0,'#fbf8f2');bg.addColorStop(.6,dj);bg.addColorStop(1,djd);g.fillStyle=bg;
 g.beginPath();g.moveTo(28,100);g.quadraticCurveTo(32,74,54,68);g.lineTo(106,68);g.quadraticCurveTo(128,74,132,100);g.fill();
 g.strokeStyle='rgba(150,140,120,.5)';g.lineWidth=.6;for(const [a,b,c2] of [[44,80,40],[116,80,120],[58,74,54]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c2,90,a-2,100);g.stroke()}
 g.fillStyle='#8a7a5a';for(let y=72;y<100;y+=3.2){g.beginPath();g.arc(cx,y,.9,0,7);g.fill()}
 /* hood (qob) up, pointed */
 const hood=()=>{g.beginPath();g.moveTo(52,72);g.quadraticCurveTo(48,46,60,26);g.quadraticCurveTo(70,12,82,4);g.quadraticCurveTo(96,14,102,30);g.quadraticCurveTo(112,48,108,72);g.closePath()};
 hood();const hg=g.createLinearGradient(50,0,110,0);hg.addColorStop(0,'#fdfbf6');hg.addColorStop(.55,dj);hg.addColorStop(1,'#cfc6b6');g.fillStyle=hg;g.fill();g.strokeStyle='#b9ae98';g.lineWidth=.7;hood();g.stroke();
 g.fillStyle='#3d2e22';g.beginPath();g.ellipse(cx,47,15.2,21,0,0,7);g.fill();
 /* face */
 const fg=g.createRadialGradient(cx-3,44,2,cx,46,15);fg.addColorStop(0,'#e5b48c');fg.addColorStop(1,'#c58a62');g.fillStyle=fg;g.beginPath();g.ellipse(cx,46,12.4,16.2,0,0,7);g.fill();
 g.fillStyle='#fbfaf6';g.beginPath();g.ellipse(cx,32.5,11.4,4.2,0,Math.PI,0);g.fill();g.fillRect(cx-11.4,32,22.8,1.6);
 g.strokeStyle='#d9d4ca';g.lineWidth=1.3;g.beginPath();g.moveTo(cx-9,39);g.quadraticCurveTo(cx-5.5,37.2,cx-2.4,38.6);g.moveTo(cx+2.4,38.6);g.quadraticCurveTo(cx+5.5,37.2,cx+9,39);g.stroke();
 const blink=(t%4300)<140;
 if(blink){g.strokeStyle='#4a3020';g.lineWidth=.8;g.beginPath();g.moveTo(cx-8,42.6);g.lineTo(cx-3.4,42.6);g.moveTo(cx+3.4,42.6);g.lineTo(cx+8,42.6);g.stroke()}
 else for(const s of [-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(cx+s*5.6,42.4,2.5,1.5,0,0,7);g.fill();g.fillStyle='#3a2416';g.beginPath();g.arc(cx+s*5.6+.3,42.5,1.15,0,7);g.fill();g.fillStyle='#fff';g.fillRect(cx+s*5.6+.5,41.8,.45,.45)}
 g.strokeStyle='rgba(120,70,40,.55)';g.lineWidth=.7;g.beginPath();g.moveTo(cx+.4,43.5);g.quadraticCurveTo(cx+1.6,48.6,cx-.6,49.6);g.stroke();
 /* beard + moustache */
 const bd=g.createLinearGradient(0,48,0,74);bd.addColorStop(0,'#eeebe5');bd.addColorStop(1,'#cfcac2');g.fillStyle=bd;
 g.beginPath();g.moveTo(cx-12,44);g.quadraticCurveTo(cx-12.6,58,cx-6,67);g.quadraticCurveTo(cx-1,74,cx,75);g.quadraticCurveTo(cx+1,74,cx+6,67);g.quadraticCurveTo(cx+12.6,58,cx+12,44);g.quadraticCurveTo(cx+9,53,cx+4,52.4);g.lineTo(cx-4,52.4);g.quadraticCurveTo(cx-9,53,cx-12,44);g.fill();
 g.strokeStyle='rgba(150,145,135,.6)';g.lineWidth=.5;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(cx+i*2.2,57);g.quadraticCurveTo(cx+i*1.6,64,cx+i*.9,70);g.stroke()}
 const op=talk?Math.abs(Math.sin(t/75))*2.2+.3:.25;g.fillStyle='#5a2a22';g.beginPath();g.ellipse(cx,54.8,2.6,op,0,0,7);g.fill();
 g.fillStyle='#e4e0d8';g.beginPath();g.moveTo(cx-8,53.6);g.quadraticCurveTo(cx-3,50.2,cx,51.6);g.quadraticCurveTo(cx+3,50.2,cx+8,53.6);g.quadraticCurveTo(cx+3,52.8,cx,53.4);g.quadraticCurveTo(cx-3,52.8,cx-8,53.6);g.fill();
 /* the raised index finger (tawhid) on every other point */
 if(st.gest){const b=Math.sin(t/260)*.8;g.fillStyle=djd;g.beginPath();g.moveTo(36,100);g.quadraticCurveTo(34,80,40,66+b);g.lineTo(50,66+b);g.quadraticCurveTo(50,84,52,100);g.fill();
  g.fillStyle=dj;g.beginPath();g.moveTo(38,98);g.quadraticCurveTo(37,80,41,68+b);g.lineTo(49,68+b);g.quadraticCurveTo(48,84,50,98);g.fill();
  g.fillStyle='#d49a72';g.beginPath();g.ellipse(45,63+b,4.6,4.4,0,0,7);g.fill();g.beginPath();g.ellipse(46.2,54+b,1.35,6,0,0,7);g.fill();g.fillStyle='#e8b894';g.fillRect(45.6,50+b,.8,.6);
  g.strokeStyle='rgba(120,70,40,.5)';g.lineWidth=.5;for(const y of [62,64.2]){g.beginPath();g.moveTo(41.6,y+b);g.lineTo(48,y+b);g.stroke()}
  if(st.gest===2){g.fillStyle='rgba(255,226,120,.35)';g.beginPath();g.arc(46.2,48+b,4+Math.sin(t/120),0,7);g.fill()}}}
function notebookScene(t,st){
 g.fillStyle='#7a2224';g.fillRect(0,0,160,144);
 g.strokeStyle='rgba(214,160,72,.45)';g.lineWidth=.8;for(let y=-14,r=0;y<150;y+=30,r++)for(let x=-14+(r%2)*13;x<170;x+=26){g.beginPath();g.moveTo(x,y+28);g.lineTo(x,y+12);g.quadraticCurveTo(x+11,y-1,x+22,y+12);g.lineTo(x+22,y+28);g.stroke();g.fillStyle='rgba(214,160,72,.35)';g.fillRect(x+10,y+18,2,2)}
 /* rahla: a low wooden lectern, slanted */
 const A=[50,8],B=[156,2],C=[150,70],D=[36,78];
 g.fillStyle='#4a2c16';g.beginPath();g.moveTo(120,72);g.lineTo(150,140);g.lineTo(156,140);g.lineTo(128,72);g.fill();g.beginPath();g.moveTo(140,72);g.lineTo(112,140);g.lineTo(118,140);g.lineTo(146,72);g.fill();
 g.fillStyle='#8a5a30';g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(...C);g.lineTo(...D);g.fill();g.fillStyle='#a8723e';g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(B[0]-1,B[1]+3);g.lineTo(A[0]-1,A[1]+3);g.fill();
 g.fillStyle='#5e3a1c';g.beginPath();g.moveTo(...D);g.lineTo(...C);g.lineTo(C[0],C[1]+4);g.lineTo(D[0],D[1]+4);g.fill();
 /* the notebook page (a parallelogram) */
 const P=(u,v)=>[A[0]+8+(B[0]-A[0]-16)*u+(D[0]-A[0]+2)*v,A[1]+7+(B[1]-A[1])*u+(D[1]-A[1]-12)*v];
 const q=[P(0,0),P(1,0),P(1,1),P(0,1)];g.fillStyle='#fbf8ef';g.beginPath();g.moveTo(...q[0]);for(const p of q.slice(1))g.lineTo(...p);g.fill();
 g.strokeStyle='rgba(90,130,200,.35)';g.lineWidth=.4;for(let i=1;i<10;i++){const v=i/10;g.beginPath();g.moveTo(...P(0,v));g.lineTo(...P(1,v));g.stroke()}
 g.strokeStyle='rgba(200,60,60,.4)';g.beginPath();g.moveTo(...P(.08,0));g.lineTo(...P(.08,1));g.stroke();
 /* what has been written so far */
 const NL=Math.min(9,st.lines),cur=st.writing?Math.min(1,(t-st.w0)/2400):1;
 g.strokeStyle='#22408a';g.lineWidth=.55;
 for(let i=0;i<NL;i++){const v=(i+.75)/10,end=i===NL-1&&st.writing?.12+.8*cur:.12+.8*(.55+((i*37)%40)/100);g.beginPath();for(let u=.12;u<=end;u+=.006){const [x,y]=P(u,v);const w=Math.sin(u*230+i)*.7+Math.sin(u*71)*.4;u===.12?g.moveTo(x,y+w):g.lineTo(x,y+w)}g.stroke()}
 /* pen + hand */
 const li=Math.max(0,NL-1),v=(li+.75)/10,u=st.writing&&cur<1?.12+.8*cur:.12+.8*(.55+((li*37)%40)/100)+Math.sin(t/300)*.01,[px,py0]=P(u,v),py=py0+(st.writing&&cur<1?Math.sin(t/38)*.8:-1.5+Math.abs(Math.sin(t/420))*1.5);
 g.fillStyle='#2c4e8a';g.beginPath();g.moveTo(10,144);g.quadraticCurveTo(14,104,34,96);g.quadraticCurveTo(px-30,py+16,px-9,py+8);g.lineTo(px-5,py+15);g.quadraticCurveTo(px-30,py+30,40,120);g.lineTo(30,144);g.fill();
 g.fillStyle='#d9a37a';g.beginPath();g.ellipse(px-5,py+9,5.2,4.2,-.5,0,7);g.fill();g.beginPath();g.ellipse(px-2.4,py+5.8,1.6,2.4,-.6,0,7);g.fill();
 g.strokeStyle='#1b2a4a';g.lineWidth=1.4;g.beginPath();g.moveTo(px-7,py+3);g.lineTo(px,py);g.stroke();g.fillStyle='#d4af37';g.fillRect(px-7.6,py+2.4,1.4,1.4);
 /* Hamza seen from behind, at the lectern */
 g.save();g.translate(0,-14);
 g.fillStyle='#2c4e8a';g.beginPath();g.moveTo(-6,160);g.quadraticCurveTo(-4,92,22,84);g.quadraticCurveTo(44,86,46,110);g.lineTo(46,160);g.fill();
 g.fillStyle='#c98f68';g.beginPath();g.ellipse(26,79,6,5,0,0,7);g.fill();
 g.fillStyle='#4a2e1c';g.beginPath();g.ellipse(22,56,19,21,.15,0,7);g.fill();
 g.fillStyle='#d9a37a';g.beginPath();g.ellipse(38,62,3.2,5.6,.2,0,7);g.fill();g.beginPath();g.moveTo(37,52);g.quadraticCurveTo(43,60,39,73);g.quadraticCurveTo(36,66,37,52);g.fill();
 g.strokeStyle='rgba(30,18,10,.5)';g.lineWidth=.6;for(let i=0;i<7;i++){g.beginPath();g.moveTo(8+i*4,40+i%2*2);g.quadraticCurveTo(12+i*4,56,10+i*4.4,72);g.stroke()}
 g.restore();
 if(st.title){g.fillStyle='rgba(20,12,8,.55)';g.fillRect(0,0,108,10);g.fillStyle='#ffe9a8';g.font='bold 4.6px sans-serif';g.textAlign='left';g.fillText(tr(st.title).slice(0,46),3,6.6)}}
function lessonScene(st){return _t=>{const t=clock;
 const k=Math.min(1,(t-st.mt)/380);
 if(st.mode==='imam'){mosqueBack(t);imamBust(t,st);if(st.title){g.fillStyle='rgba(15,52,43,.85)';g.fillRect(0,0,110,10);g.fillStyle='#ffe9a8';g.font='bold 4.6px sans-serif';g.textAlign='left';g.fillText(tr(st.title).slice(0,48),3,6.6)}}
 else notebookScene(t,st);
 if(k<1){g.fillStyle=`rgba(255,250,235,${1-k})`;g.fillRect(0,0,160,144)}}}
async function lessonRun(L,o={}){const st={mode:'imam',title:L.t,lines:0,gest:0,mt:clock,writing:0,w0:0},IM=`Imam Yusuf`;
 await fadeOut();setCut(lessonScene(st));await fadeIn();
 for(let i=0;i<L.s.length;i++){st.gest=L.s[i].startsWith('"')||L.s[i].includes('(4')?2:(i%2);await say(L.s[i],IM)}
 if(L.q&&L.q.length){st.mode='note';st.mt=clock;st.lines=1;st.writing=1;st.w0=clock;
  await say(o.noteLine||`(Hamza writes the lesson in his notebook. Now the Imam asks questions.)`);
  for(const q of L.q){st.lines++;st.writing=1;st.w0=clock;await quiz(q[0],q[1],q[2],q[3]||null,q[4]||`Not quite — think about what the Imam explained.`,IM);st.writing=0}
  st.mode='imam';st.mt=clock}
 if(L.end)for(const e of L.end){st.gest=1;await say(e,IM)}
 await fadeOut();setCut(null);await fadeIn()}
