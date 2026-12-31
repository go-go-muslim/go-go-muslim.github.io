/* src/lessons/rows-art.js
   Praying in congregation, seen from behind, in the creator's art (Dec 30):
   - the mosque: the mihrab wall of the mosque panorama (assets/art/pray-pano.png);
   - ONE row of worshippers, shoulder to shoulder, Hamza slightly right of the middle, Imam Yusuf in front;
   - Hamza uses his back-view prayer frames (k11-k24 in assets/art/prayer.png); Imam Yusuf and the worshippers keep
     their drawn figures until the creator's sheets seen from behind arrive (prompts: section 17 of the prompt document);
   - one rak'ah is shown, then the screen goes black until the last sitting, then the salam: RIGHT, then LEFT;
     about 20 seconds in all (rakahSeq in rows-scene.js).
   (All files share one scope and load in the order of src/manifest.json.) */
/* until the creator's sheets arrive, Imam Yusuf and the other worshippers keep their simple drawn figures (backPerson);
   only Hamza uses his own back-view frames */
function rowArtReady(){return !!(PA.k11&&PA.k24)}
/* which frame for a pose; salamL is salamR mirrored (from behind, his right is OUR right: k24 turns to his right) */
const ROW_FRAME={stand:'k11',itidal:'k11',qiyam:'k13',takbir:'k12',dua:'k12',dua2:'k12',ruku:'k14',sujud:'k21',sit:'k22',tash:'k23',salamR:'k24',salamL:'k24'};
function rowDraw(c,x,y,s,flip){if(!c)return;const w=c.width*s,h=c.height*s;
 if(flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-w/2,y-h,w,h);g.restore()}else g.drawImage(c,x-w/2,y-h,w,h)}
const _rowsSceneOld=rowsScene;
rowsScene=function(st){const old=_rowsSceneOld(st);return t=>{if(!rowArtReady()||!IMG.prayPano)return old(t);
 const P=rowsPose(st),pose=P.k<.5?P.from:P.p,out=st.place==='musalla';
 if(st.black){g.fillStyle='#000';g.fillRect(0,0,160,144);
  if(st.cap){g.fillStyle='#ffd84a';g.font='bold 6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(st.cap),80,74);g.direction='ltr';g.textAlign='left'}return}
 /* the background */
 if(out){const top=st.dark?'#5d6680':st.cloud?'#7d8898':'#7fbde6',bot=st.dark?'#a7a08a':st.cloud?'#b8bec6':'#d8ecf7';const gr=g.createLinearGradient(0,0,0,90);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,160,92);
  g.fillStyle='#8aa06a';g.beginPath();g.moveTo(0,90);for(let x=0;x<=160;x+=10)g.lineTo(x,84+Math.sin(x/23)*4);g.lineTo(160,94);g.lineTo(0,94);g.fill();
  g.fillStyle='#c9a978';g.fillRect(0,92,160,52);g.fillStyle='rgba(120,90,50,.25)';for(let y=98;y<144;y+=9)g.fillRect(0,y,160,.8)}
 else g.drawImage(IMG.prayPano,314,0,187,168,0,0,160,144);   /* the mihrab wall, centred */
 if(st.dark){g.fillStyle=`rgba(20,20,40,${.38*st.dark})`;g.fillRect(0,0,160,144)}
 /* the funeral bier in front of the imam */
 if(st.bier){g.fillStyle='#2b2135';g.fillRect(60,106,40,8);g.fillStyle='#2f6e4a';g.fillRect(61,103,38,8);g.fillStyle='#e0c060';g.fillRect(61,105.5,38,1)}
 /* Imam Yusuf, in front */
 const imP=st.imPose?{p:st.imPose,k:1,from:st.imPose}:P;backPerson(80,st.bier?118:116,1.25,imP,st.cloak?['#e9e2cf','#c8bfa6']:['#f2efe6','#d8d2c2'],{cap:1,hair:'#9a9a9a'});
 if(st.cloak){g.fillStyle='rgba(60,110,90,.9)';g.fillRect(71,st.bier?82:80,18,4)}
 /* one row, shoulder to shoulder; Hamza (index 4) is just right of the middle */
 const gp=st.gap!=null?stV(st,'gap'):1,fk=ROW_FRAME[pose]||'k11',flip=pose==='salamL';let me=null;
 for(let i=0;i<8;i++){const x=80+(i-3.5)*20.5*gp;if(i===4){me=x;continue}
  const qs=st.qassim&&i===5;backPerson(x,153,1.5,P,qs?['#7d6e4f','#6a5c40']:ROBES[(i*3)%ROBES.length],qs?{wide:1.35,hair:'#1a1414',skin:'#c98d62'}:{cap:i%3===0,hood:i%4===1,hair:['#2b1d14','#3a2a20','#6a6a6a','#1e1a18'][i%4]})}
 rowDraw(PA[fk],me,153,.5,flip);
 if(pose==='stand'||pose==='qiyam'||pose==='takbir'||pose==='itidal'){g.fillStyle='#ffd84a';g.beginPath();g.moveTo(me,96);g.lineTo(me-2.4,92);g.lineTo(me+2.4,92);g.closePath();g.fill()}
 if(st.rain){g.strokeStyle='rgba(200,225,255,.7)';g.lineWidth=.7;for(let i=0;i<70;i++){const x=(i*37+t*.12)%170-5,y=(i*53+t*.35)%150-6;g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y+6);g.stroke()}}
 if(st.cap){g.fillStyle='rgba(43,33,53,.85)';g.fillRect(0,0,160,11);g.fillStyle='#ffd84a';g.font='bold 5.6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(st.cap),80,7.6);g.direction='ltr';g.textAlign='left'}}};
/* 'black': the screen goes dark for the rak'ahs that are not shown */
playRows=async function(st,seq){hideDlg();for(const [p,ms,cap] of seq){if(cap!==undefined)st.cap=cap;
 if(p==='black'){st.black=1;await wt(ms);st.black=0;continue}
 await toRowsPose(st,p,Math.min(500,ms));await wt(Math.max(0,ms-500))}};
