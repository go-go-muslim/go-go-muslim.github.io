/* src/lessons/rows-scene.js
   Praying in rows, seen from behind: shoulders and feet touching, the rows straight and tight
   ("Straighten your rows, for straight rows are part of a complete prayer." al-Bukhari 723).
   Used for the congregation, the funeral prayer, the rain prayer and the eclipse prayer.
   rowsScene(st) draws; playRows(st, seq) plays a list of positions [pose, ms, caption].
   Poses: stand, takbir, ruku, sujud, sit, dua (hands raised), dua2 (backs of the hands up),
   salamR, salamL.  st.place: 'mosque' | 'musalla';  st.bier: the funeral bier in front;
   st.rain / st.dark / st.cloud: weather;  st.cloak: the imam's cloak turned (rain prayer).
   (All files share one scope and load in the order of src/manifest.json.) */
const ROBES=[['#f2efe6','#d8d2c2'],['#d9c7a0','#b9a57c'],['#a9b4bf','#8792a0'],['#7b9e83','#5f8268'],['#6f86a8','#566d8f'],['#c8b8a6','#a89582'],['#e8e4da','#cfc8b8'],['#8c7a66','#6e5d4b']];
function rowsPose(st){const a=st.an&&st.an.pose;if(!a)return {p:st.pose,k:1,from:st.pose};const k=Math.min(1,(clock-a.t0)/a.d);return {p:st.pose,k,from:a.f}}
/* one worshipper from behind; x = centre, y = feet, s = scale */
function backPerson(x,y,s,P,c,o={}){const pose=P.p,k=P.k,[ro,rd]=c,skin=o.skin||'#d9a57e',O='#2b2135';
 const H=(a,b)=>a+(b-a)*k;                                       /* blend from the previous pose */
 const lvl={stand:1,qiyam:1,itidal:1,takbir:1,dua:1,dua2:1,salamR:.55,salamL:.55,ruku:.62,sit:.55,tash:.55,sujud:.3}, L=H(lvl[P.from]||1,lvl[pose]||1);
 const hT=34*s*L+6*s*(1-L),sh=Math.max(7,(28-(1-L)*14))*s,w=11*s*(o.wide||1);
 /* feet (soles show when sitting or in sujud) */
 if(L<.7){g.fillStyle='#e9d2b6';g.beginPath();g.ellipse(x-4*s,y-1.2*s,2.6*s,1.6*s,0,0,7);g.ellipse(x+4*s,y-1.2*s,2.6*s,1.6*s,0,0,7);g.fill()}
 /* robe: a rounded back, lower and wider when bowing or prostrating */
 const top=y-sh-(L<.4?2*s:0),bw=w*(L<.7?1.18:1);
 g.fillStyle=O;g.beginPath();g.moveTo(x-bw-.6,y);g.lineTo(x-w*.9-.6,top+3*s);g.quadraticCurveTo(x,top-3*s-.6,x+w*.9+.6,top+3*s);g.lineTo(x+bw+.6,y);g.closePath();g.fill();
 g.fillStyle=ro;g.beginPath();g.moveTo(x-bw,y);g.lineTo(x-w*.9,top+3*s);g.quadraticCurveTo(x,top-3*s,x+w*.9,top+3*s);g.lineTo(x+bw,y);g.closePath();g.fill();
 g.fillStyle=rd;g.fillRect(x-.3*s,top+3*s,.6*s,y-top-3*s);if(o.hood&&L>.7){g.beginPath();g.moveTo(x-4*s,top+1*s);g.lineTo(x,top+9*s);g.lineTo(x+4*s,top+1*s);g.fill()}
 /* hands: raised for takbir / du'a, at the sides otherwise */
 const hand=(hx,hy)=>{g.fillStyle=O;g.beginPath();g.arc(hx,hy,1.9*s+.5,0,7);g.fill();g.fillStyle=skin;g.beginPath();g.arc(hx,hy,1.9*s,0,7);g.fill()};
 if(pose==='takbir'||pose==='dua'||pose==='dua2'){const up=pose==='takbir'?H(0,1):1,hy=y-hT-(pose==='takbir'?1:-9)*s*up,dx=(pose==='takbir'?8.5:7.5)*s;
  g.strokeStyle=ro;g.lineWidth=3.2*s;g.lineCap='round';for(const sd of [-1,1]){g.beginPath();g.moveTo(x+sd*w*.85,top+5*s);g.lineTo(x+sd*dx,hy+2*s);g.stroke()}
  if(pose==='dua2'){g.fillStyle=skin;for(const sd of [-1,1]){g.beginPath();g.ellipse(x+sd*dx,hy,2.3*s,1.4*s,0,0,7);g.fill()}}else{hand(x-dx,hy);hand(x+dx,hy)}}
 /* head (hidden low in sujud), with a white cap for some */
 if(L>.35){const hx=x+(pose==='salamR'?1.2*s*k:pose==='salamL'?-1.2*s*k:0),hy=y-hT;
  g.fillStyle=O;g.beginPath();g.arc(hx,hy,5.2*s+.6,0,7);g.fill();g.fillStyle=o.hair||'#3a2a20';g.beginPath();g.arc(hx,hy,5.2*s,0,7);g.fill();
  g.fillStyle=skin;g.beginPath();g.ellipse(hx-5*s,hy+.6*s,1.3*s,1.9*s,0,0,7);g.ellipse(hx+5*s,hy+.6*s,1.3*s,1.9*s,0,0,7);g.fill();
  if(pose==='salamR'||pose==='salamL'){const sd=pose==='salamR'?1:-1;g.fillStyle=skin;g.beginPath();g.ellipse(hx+sd*3.8*s,hy+1.2*s,1.8*s*k,3.2*s,0,0,7);g.fill()}
  if(o.cap){g.fillStyle='#ffffff';g.beginPath();g.arc(hx,hy-1.2*s,5.3*s,Math.PI*1.05,Math.PI*1.95);g.closePath();g.fill()}}
 if(o.me){g.fillStyle='#ffd84a';g.beginPath();g.moveTo(x,y-hT-12*s);g.lineTo(x-2.4,y-hT-16*s);g.lineTo(x+2.4,y-hT-16*s);g.closePath();g.fill()}}
function rowsScene(st){return t=>{const P=rowsPose(st),out=st.place==='musalla';
 /* background */
 if(out){const top=st.dark?'#5d6680':st.cloud?'#7d8898':'#7fbde6',bot=st.dark?'#a7a08a':st.cloud?'#b8bec6':'#d8ecf7';const gr=g.createLinearGradient(0,0,0,60);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,160,62);
  if(st.cloud){g.fillStyle='rgba(110,118,132,.85)';for(const [cx,cy,r] of [[30,16,14],[52,12,16],[78,18,15],[108,12,17],[134,18,14]]){g.beginPath();g.arc(cx+Math.sin(t/3000+cx)*3,cy,r,0,7);g.fill()}}
  g.fillStyle='#8aa06a';g.beginPath();g.moveTo(0,58);for(let x=0;x<=160;x+=10)g.lineTo(x,52+Math.sin(x/23)*4);g.lineTo(160,62);g.lineTo(0,62);g.fill();
  g.fillStyle='#c9a978';g.fillRect(0,60,160,84);g.fillStyle='rgba(120,90,50,.25)';for(let y=66;y<144;y+=9)g.fillRect(0,y,160,.8)}
 else{g.fillStyle='#efe4cc';g.fillRect(0,0,160,62);g.fillStyle='#e6efe8';g.fillRect(0,8,160,6);g.fillStyle='#2f7f6a';for(let x=2;x<160;x+=8){g.beginPath();g.moveTo(x+3,8.5);g.lineTo(x+6,11);g.lineTo(x+3,13.5);g.lineTo(x,11);g.fill()}
  g.fillStyle='#c9a24a';g.beginPath();g.moveTo(66,62);g.lineTo(66,30);g.quadraticCurveTo(80,12,94,30);g.lineTo(94,62);g.fill();g.fillStyle='#2f6e5a';g.beginPath();g.moveTo(69,62);g.lineTo(69,32);g.quadraticCurveTo(80,18,91,32);g.lineTo(91,62);g.fill();
  g.fillStyle='#a8433a';g.fillRect(0,60,160,84);g.fillStyle='#8f3530';for(let y=66;y<144;y+=13)g.fillRect(0,y,160,1.2);g.fillStyle='#d9a441';for(let y=69;y<144;y+=13)for(let x=4;x<160;x+=10)g.fillRect(x,y,1,1)}
 if(st.dark){g.fillStyle=`rgba(20,20,40,${.38*st.dark})`;g.fillRect(0,0,160,144)}
 /* the funeral bier in front of the imam */
 if(st.bier){g.fillStyle='#2b2135';g.fillRect(57,70,46,10);g.fillStyle='#2f6e4a';g.fillRect(58,66,44,10);g.fillStyle='#e0c060';g.fillRect(58,69,44,1.2);g.fillStyle='#6b4a2f';g.fillRect(58,76,2,6);g.fillRect(100,76,2,6)}
 /* the imam */
 const imP=st.imPose?{p:st.imPose,k:1,from:st.imPose}:P;
 backPerson(80,st.bier?86:74,.82,imP,st.cloak?['#e9e2cf','#c8bfa6']:['#f2efe6','#d8d2c2'],{cap:1,hair:'#9a9a9a'});
 if(st.cloak){g.fillStyle='rgba(60,110,90,.9)';g.fillRect(73,st.bier?66:54,14,3)}
 /* the rows, far to near, shoulders touching */
 const rows=st.rows||3,gp=st.gap!=null?stV(st,'gap'):1;for(let r=0;r<rows;r++){const s=.9+r*.22,y=(st.bier?104:94)+r*19,per=Math.ceil(160/(22*s))+1,x0=80-((per-1)*22*s*gp)/2;
  for(let i=0;i<per;i++){const x=x0+i*22*s*gp,me=r===rows-1&&i===Math.floor(per/2),qs=st.qassim&&r===rows-1&&i===Math.floor(per/2)+1,c=me?['#fbfbf6','#dedbd0']:qs?['#7d6e4f','#6a5c40']:ROBES[(i*3+r*5)%ROBES.length];
   backPerson(x,y,s,P,c,qs?{wide:1.35,hair:'#1a1414',skin:'#c98d62'}:{cap:me||(i+r)%3===0,hood:!me&&(i+r)%4===1,hair:['#2b1d14','#3a2a20','#6a6a6a','#1e1a18'][(i+r)%4],me})}}
 /* rain */
 if(st.rain){g.strokeStyle='rgba(200,225,255,.7)';g.lineWidth=.7;for(let i=0;i<70;i++){const x=(i*37+t*.12)%170-5,y=(i*53+t*.35)%150-6;g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y+6);g.stroke()}}
 if(st.cap){g.fillStyle='rgba(43,33,53,.85)';g.fillRect(0,0,160,11);g.fillStyle='#ffd84a';g.font='bold 5.6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(st.cap),80,7.6);g.direction='ltr';g.textAlign='left'}}}
async function toRowsPose(st,p,ms=500){st.an=st.an||{};st.an.pose={f:st.pose,t0:clock,d:Math.max(1,ms)};st.pose=p;await wt(ms+40);st.an.pose=null}
async function playRows(st,seq){hideDlg();for(const [p,ms,cap] of seq){if(cap!==undefined)st.cap=cap;await toRowsPose(st,p,Math.min(500,ms));await wt(Math.max(0,ms-500))}}
/* the congregation, about 20 seconds (Dec 30): the first rak'ah is shown, the screen goes black until the last
   sitting, then the tashahhud and the salam, to the RIGHT first, then to the left */
function rakahSeq(n){const c=RAW(fmt(`Rak'ah {i} of {n}`,{i:1,n}));
 const s=[['takbir',1500,`Allahu akbar`],['qiyam',2500,c],['ruku',2000,c],['itidal',1300,c],['sujud',1700,c],['sit',1200,c],['sujud',1700,c]];
 if(n>1)s.push(['black',2600,`The prayer continues until the last sitting…`]);
 s.push(['tash',2200,`At-tashahhud`],['salamR',1500,`As-salamu 'alaykum wa rahmatullah`],['salamL',1500,`As-salamu 'alaykum wa rahmatullah`]);return s}
