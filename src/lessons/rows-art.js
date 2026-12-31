/* src/lessons/rows-art.js
   Praying in congregation, seen from behind, in the creator's art (Dec 30):
   - the mosque: the mihrab wall of the mosque panorama (assets/art/pray-pano.png);
   - ONE row of worshippers, shoulder to shoulder, Hamza slightly right of the middle, Imam Yusuf in front;
   - Imam Yusuf, seven worshippers and Hamza from the creator's sheets seen from behind (Dec 31, assets/art/back-prayer.png);
   - one rak'ah is shown, then the screen goes black until the last sitting, then the salam: RIGHT, then LEFT;
     about 20 seconds in all (rakahSeq in rows-scene.js).
   (All files share one scope and load in the order of src/manifest.json.) */
/* the creator's back-view sheets (tools/cut-back-prayer.py): Imam Yusuf, eight worshippers and Hamza */
const BKS={};
ARTP.then(()=>loadImg('backPrayer','art/back-prayer.png')).then(()=>{const im=IMG.backPrayer;if(!im)return;
 for(const k in BACKDATA){const [x,y,w,h]=BACKDATA[k];const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);BKS[k]=c}});
function rowArtReady(){return !!(BKS.imam0&&BKS.h0)}
/* cell for a pose: the grown-ups' sheets (imam, worshippers) and Hamza's sheet; salam to the left: Hamza's is mirrored */
const BK_MAN={stand:0,takbir:1,dua:1,dua2:1,qiyam:2,itidal:3,ruku:4,sujud:5,sit:6,tash:6,salamR:7,salamL:8};
const BK_HAMZA={stand:0,itidal:0,takbir:1,dua:1,dua2:1,qiyam:2,ruku:3,sujud:4,sit:5,tash:6,salamR:7,salamL:7};
const ROW_MEN=[0,4,2,7,1,5,3];            /* who stands where, left to right (Hamza between the 4th and the 5th) */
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
 const ip=st.imPose||pose;rowDraw(BKS['imam'+(BK_MAN[ip]??0)],80,st.bier?118:116,.42);
 if(st.cloak){g.fillStyle='rgba(60,110,90,.9)';g.fillRect(71,st.bier?82:80,18,4)}
 /* one row, shoulder to shoulder; Hamza (index 4) is just right of the middle */
 const gp=st.gap!=null?stV(st,'gap'):1,cm=BK_MAN[pose]??0;let me=null;
 for(let i=0;i<8;i++){const x=80+(i-3.5)*20.5*gp;if(i===4){me=x;continue}
  const n=ROW_MEN[i<4?i:i-1],qs=st.qassim&&i===5;rowDraw(BKS[`w${qs?3:n}_${cm}`],x,153,qs?.56:.5)}
 rowDraw(BKS['h'+(BK_HAMZA[pose]??0)],me,153,.5,pose==='salamL');
 if(pose==='stand'||pose==='qiyam'||pose==='takbir'||pose==='itidal'){g.fillStyle='#ffd84a';g.beginPath();g.moveTo(me,96);g.lineTo(me-2.4,92);g.lineTo(me+2.4,92);g.closePath();g.fill()}
 if(st.rain){g.strokeStyle='rgba(200,225,255,.7)';g.lineWidth=.7;for(let i=0;i<70;i++){const x=(i*37+t*.12)%170-5,y=(i*53+t*.35)%150-6;g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y+6);g.stroke()}}
 if(st.cap){g.fillStyle='rgba(43,33,53,.85)';g.fillRect(0,0,160,11);g.fillStyle='#ffd84a';g.font='bold 5.6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(st.cap),80,7.6);g.direction='ltr';g.textAlign='left'}}};
/* 'black': the screen goes dark for the rak'ahs that are not shown */
playRows=async function(st,seq){hideDlg();for(const [p,ms,cap] of seq){if(cap!==undefined)st.cap=cap;
 if(p==='black'){st.black=1;await wt(ms);st.black=0;continue}
 await toRowsPose(st,p,Math.min(500,ms));await wt(Math.max(0,ms-500))}};
