/* src/lessons/rows-art.js
   Praying in congregation, seen from behind, in the creator's art (Dec 30):
   - the mosque: the mihrab wall of the mosque panorama (assets/art/pray-pano.png);
   - ONE row of worshippers, shoulder to shoulder, Hamza slightly right of the middle, Imam Yusuf in front;
   - every figure uses the back-view prayer frames of Hamza's sheet (k11-k24 in assets/art/prayer.png): the
     grown-ups are bigger and their clothes recoloured, until the creator's own sheets of the imam and of seven
     worshippers seen from behind arrive (prompts: section 17 of the project's prompt document);
   - one rak'ah is shown, then the screen goes black until the last sitting, then the salam: RIGHT, then LEFT;
     about 20 seconds in all (rakahSeq in rows-scene.js).
   (All files share one scope and load in the order of src/manifest.json.) */
const ROW_ROBES=[[214,196,160],[168,176,186],[123,158,131],[111,134,168],[150,124,100],[232,226,212],[176,160,140]];   /* beige, grey, green, blue, brown, cream, taupe */
const ROW_CAP=[1,0,1,0,0,1,0];            /* who keeps a white cap (the others: the cap takes the robe's colour) */
const ROW_SKIN=[1,.88,.95,.8,.9,1,.85];
const ROWK=['k11','k12','k13','k14','k21','k22','k23','k24'];
const RA={};                               /* RA[i][k]: worshipper i, frame k */
function rowTint(src,rgb,skin,capWhite){const c=mkc(src.width,src.height),x=c.getContext('2d');x.drawImage(src,0,0);
 const im=x.getImageData(0,0,c.width,c.height),d=im.data,H=c.height;
 for(let y=0;y<H;y++)for(let xx=0;xx<c.width;xx++){const i=(y*c.width+xx)*4;if(!d[i+3])continue;const r=d[i],gg=d[i+1],b=d[i+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),s=mx?(mx-mn)/mx:0,v=mx/255;
  if(s<.16&&v>.55){if(capWhite&&y<H*.3)continue;const k=Math.min(1.08,v*1.05);d[i]=Math.min(255,rgb[0]*k);d[i+1]=Math.min(255,rgb[1]*k);d[i+2]=Math.min(255,rgb[2]*k)}
  else if(r>gg&&gg>b&&s>.2&&s<.62&&v>.45){d[i]*=skin;d[i+1]*=skin;d[i+2]*=skin}}
 x.putImageData(im,0,0);return c}
function rowArtReady(){if(RA.ok)return true;if(!PA.k11||!PA.k24)return false;
 ROW_ROBES.forEach((rgb,i)=>{RA[i]={};for(const k of ROWK)RA[i][k]=rowTint(PA[k],rgb,ROW_SKIN[i],ROW_CAP[i])});RA.ok=1;return true}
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
 const ip=st.imPose||pose;rowDraw(PA[ROW_FRAME[ip]||'k11'],80,st.bier?118:116,.5,ip==='salamL');
 if(st.cloak){g.fillStyle='rgba(60,110,90,.9)';g.fillRect(71,st.bier?82:80,18,4)}
 /* one row, shoulder to shoulder; Hamza (index 4) is just right of the middle */
 const gp=st.gap!=null?stV(st,'gap'):1,fk=ROW_FRAME[pose]||'k11',flip=pose==='salamL';let me=null;
 for(let i=0;i<8;i++){const x=80+(i-3.5)*20.5*gp;if(i===4){me=x;continue}
  const w=i<4?i:i-1,c=st.qassim&&i===5?RA[4][fk]:RA[w][fk];rowDraw(c,x,153,st.qassim&&i===5?.66:.58,flip)}
 rowDraw(PA[fk],me,153,.5,flip);
 if(pose==='stand'||pose==='qiyam'||pose==='takbir'||pose==='itidal'){g.fillStyle='#ffd84a';g.beginPath();g.moveTo(me,96);g.lineTo(me-2.4,92);g.lineTo(me+2.4,92);g.closePath();g.fill()}
 if(st.rain){g.strokeStyle='rgba(200,225,255,.7)';g.lineWidth=.7;for(let i=0;i<70;i++){const x=(i*37+t*.12)%170-5,y=(i*53+t*.35)%150-6;g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y+6);g.stroke()}}
 if(st.cap){g.fillStyle='rgba(43,33,53,.85)';g.fillRect(0,0,160,11);g.fillStyle='#ffd84a';g.font='bold 5.6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(st.cap),80,7.6);g.direction='ltr';g.textAlign='left'}}};
/* 'black': the screen goes dark for the rak'ahs that are not shown */
playRows=async function(st,seq){hideDlg();for(const [p,ms,cap] of seq){if(cap!==undefined)st.cap=cap;
 if(p==='black'){st.black=1;await wt(ms);st.black=0;continue}
 await toRowsPose(st,p,Math.min(500,ms));await wt(Math.max(0,ms-500))}};
