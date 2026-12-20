/* src/features/clock/shadow-stick.js
   The shadow stick (miqyas): Dhuhr and Asr.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- the shadow stick (miqyas) on Lookout Hill: Dhuhr and Asr ---------- */
function shadowVec(gm,L){const s=sunAt(gm);if(s.alt<.8)return null;const len=Math.min(L*7,L/Math.tan(rad(s.alt)));return[Math.sin(s.azS)*len,-Math.cos(s.azS)*len,len]}
N('gnomon',{draw:(x,y)=>{const bx=x+8,by=y+12;g.fillStyle='rgba(40,30,20,.25)';g.beginPath();g.ellipse(bx,by+1,3,1,0,0,7);g.fill();
  if(G.gm!=null){const v=shadowVec(G.gm,7);if(v){g.strokeStyle='rgba(30,24,40,.45)';g.lineWidth=1.3;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+v[0],by+v[1]*.6);g.stroke()}}
  g.fillStyle='#6a4a2a';g.fillRect(bx-.6,by-9,1.2,9.5);g.fillStyle='#8a6a42';g.fillRect(bx-.6,by-9,.5,9)},at:()=>['hill',10,4,'down'],talk:gnomonTalk});
function gnomonScene(){return _t=>{const gm=G.gm,p=GPT(),cx=80,cy=50,L=8,R=44;const a=sunAt(gm).alt;
 g.fillStyle='#2a2016';g.fillRect(0,0,160,144);g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();
 const sg=g.createRadialGradient(cx,cy,4,cx,cy,R);sg.addColorStop(0,'#ead9b0');sg.addColorStop(1,'#cdb88a');g.fillStyle=sg;g.fillRect(0,0,160,100);
 if(a<-1){g.fillStyle='rgba(10,16,58,.45)';g.fillRect(0,0,160,100)}
 g.fillStyle='rgba(120,90,50,.25)';for(let i=0;i<70;i++)g.fillRect((i*47)%160,(i*23)%100,1,1);
 /* noon shadow and the Asr circle */
 const noon=shadowVec(p.zawal,L),asrF=S.asr==='hanafi'?2:1;if(noon){const rA=L*asrF+noon[2];
  g.strokeStyle='rgba(150,60,30,.75)';g.setLineDash([2,1.5]);g.lineWidth=.8;g.beginPath();g.arc(cx,cy,rA,0,7);g.stroke();g.setLineDash([]);
  g.strokeStyle='rgba(40,90,60,.8)';g.lineWidth=.8;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-noon[2]-2);g.stroke();g.fillStyle='#2f6a4a';g.beginPath();g.arc(cx,cy-noon[2],1.3,0,7);g.fill();
  g.font='bold 4.4px sans-serif';g.textAlign='left';g.fillStyle='#2f6a4a';g.fillText(pName('dhuhr'),cx+2,cy-noon[2]+1.5);g.fillStyle='#963c1e';g.fillText(pName('asr'),cx+rA*.72+1,cy-rA*.72)}
 /* sundial: where the tip of the shadow falls at each full hour */
 g.font='3.6px sans-serif';g.textAlign='center';for(let h=Math.ceil(p.rise/60);h*60<p.set;h++){const v=shadowVec(h*60,L);if(!v||v[2]>R-2)continue;g.fillStyle='#5a4428';g.beginPath();g.arc(cx+v[0],cy+v[1],.8,0,7);g.fill();g.fillText(String(h),cx+v[0],cy+v[1]-1.6)}
 /* the shadow now */
 const v=shadowVec(gm,L);if(v){g.strokeStyle='rgba(30,24,40,.65)';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+v[0],cy+v[1]);g.stroke();g.lineCap='butt'}
 g.fillStyle='#4a3018';g.beginPath();g.arc(cx,cy,2.2,0,7);g.fill();g.fillStyle='#8a6a42';g.beginPath();g.arc(cx-.6,cy-.6,1.2,0,7);g.fill();
 g.restore();lensRing(cx,cy,R);g.fillStyle='#ffe9a8';g.font='bold 5px sans-serif';g.textAlign='center';g.fillText('N',cx,4.5);g.fillText('S',cx,99);g.fillText('E',cx+R+5,cy+2);g.fillText('W',cx-R-5,cy+2);
 g.textAlign='left';g.fillStyle='rgba(20,15,10,.75)';g.fillRect(2,2,30,9);g.fillStyle='#ffe9a8';g.font='bold 4.6px sans-serif';g.fillText(HM(gm),4,8.2)}}
function gnomonText(){const gm=G.gm,p=GPT(),a=sunAt(gm).alt,T=HM,h=S.asr==='hanafi';
 if(a<.8)return fmt(`The sun is below the horizon: the stick has no shadow. Come back in the daytime. (Today: Dhuhr {d}, Asr {a}.)`,{d:T(p.dhuhr),a:T(p.asr)});
 if(gm<p.zawal)return fmt(`The shadow points to the west and gets SHORTER as the sun climbs. It is not Dhuhr yet: Dhuhr begins when the shadow stops shrinking and starts to grow again (zawal), today at about {z} — adhan at {d}.`,{z:T(p.zawal),d:T(p.dhuhr)});
 if(gm<p.asr)return fmt(h?`The shadow has passed its shortest length (the noon shadow) and now grows towards the east: the sun has passed the middle of the sky — it is Dhuhr time. For Asr (Hanafi), the shadow must reach the circle: TWICE the stick's length plus the noon shadow ({a}).`:`The shadow has passed its shortest length (the noon shadow) and now grows towards the east: the sun has passed the middle of the sky — it is Dhuhr time. Asr begins when the tip reaches the circle: the stick's length plus the noon shadow ({a}).`,{a:T(p.asr)});
 return fmt(`The tip of the shadow has passed the circle: the shadow of each thing is now as long as itself, plus the noon shadow — it is Asr time ({a}). Jibril led the Prophet ﷺ in Asr "when the shadow of everything was like itself." (Abu Dawud 393) Pray it before the sun turns yellow. (Muslim 612)`,{a:T(p.asr)})}
async function gnomonTalk(){initClock();await fadeOut();setCut(gnomonScene());await fadeIn();
 await say(`A straight stick planted in the ground: a miqyas. Its shadow tells the time of Dhuhr and Asr. The numbers are the hours on the game clock.`);
 for(;;){await say(RAW(tr(gnomonText())));const i=await ask(RAW(fmt(tr('Game time {t}'),{t:HM(G.gm)})),[`Keep watching (time passes)`,`Stop`]);if(i===0)await watchTime(40);else break}
 await fadeOut();setCut(null);await fadeIn()}
