/* src/features/clock/telescopes.js
   Telescope views (north, east, west) following the game clock.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- the telescope views ---------- */
const mixc=(c1,c2,k)=>c1.map((v,i)=>Math.round(v+(c2[i]-v)*k));
const SKYK=[[-20,[7,10,32],[13,18,48],[13,18,48]],[-14,[11,16,48],[58,28,52],[20,24,56]],[-8,[20,29,72],[140,58,62],[44,42,90]],[-3,[42,63,122],[236,132,74],[150,118,168]],[2,[80,130,205],[246,190,120],[214,198,214]],[10,[79,151,223],[200,226,245],[191,225,245]]];
function skyCols(a,facing){let i=0;while(i<SKYK.length-2&&a>SKYK[i+1][0])i++;const A=SKYK[i],B=SKYK[i+1],k=Math.max(0,Math.min(1,(a-A[0])/(B[0]-A[0])));
 return[mixc(A[1],B[1],k),mixc(facing?A[2]:A[3],facing?B[2]:B[3],k)]}
const rgb=c=>`rgb(${c[0]},${c[1]},${c[2]})`;
const STARS=Array.from({length:60},(_,i)=>[(i*53.7)%150+5,(i*29.3)%62+2,(i%7===0)?1.3:.8]);
function moonDisk(x,y,r,age){const ph=age/29.530588853,c=Math.cos(ph*2*Math.PI),wax=ph<.5;
 g.fillStyle='rgba(30,34,60,.9)';g.beginPath();g.arc(x,y,r,0,7);g.fill();
 g.fillStyle='#f4efd8';g.beginPath();g.arc(x,y,r,wax?-Math.PI/2:Math.PI/2,wax?Math.PI/2:Math.PI*1.5);g.fill();
 g.fillStyle=c>0?'rgba(30,34,60,1)':'#f4efd8';g.beginPath();g.ellipse(x,y,r*Math.abs(c),r,0,0,7);g.fill();
 if(r>10){g.fillStyle='rgba(150,145,130,.25)';for(const [a,b,s] of [[-.3,-.2,.18],[.25,.3,.12],[.1,-.45,.1]]){g.beginPath();g.arc(x+a*r,y+b*r,s*r,0,7);g.fill()}}}
function lensScene(st){return _t=>{const t=clock,gm=G.gm,p=GPT(),s=sunAt(gm),a=s.alt,morning=gm<p.zawal,dir=st.dir,cx=80,cy=46,R=44,hz=dir==='north'?78:66;
 g.fillStyle='#050608';g.fillRect(0,0,160,144);g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();
 if(st.moon){const m=moonAt(gm),[top,bot]=skyCols(a,false);const gr=g.createLinearGradient(0,0,0,92);gr.addColorStop(0,rgb(top));gr.addColorStop(1,rgb(bot));g.fillStyle=gr;g.fillRect(0,0,160,100);
  if(m.alt>1){moonDisk(cx,cy,26,m.age);}else{g.fillStyle='rgba(255,255,255,.7)';g.font='bold 6px sans-serif';g.textAlign='center';g.fillText('...',cx,cy);g.textAlign='left'}g.restore();lensRing(cx,cy,R);return}
 const facing=(dir==='east'&&morning)||(dir==='west'&&!morning);const [top,bot]=skyCols(a,facing);
 const gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,rgb(top));gr.addColorStop(1,rgb(bot));g.fillStyle=gr;g.fillRect(0,0,160,hz);
 const sv=Math.max(0,Math.min(1,(-a-7)/9));
 if(sv>0){for(const [x,y,r] of STARS){const tw=.6+.4*Math.sin(t/300+x);g.fillStyle=`rgba(255,255,255,${sv*tw})`;g.fillRect(x,y,r,r)}}
 if(dir==='north'&&sv>0){const th=(gm/1440)*2*Math.PI*1.0027+(G.cal||0)*.0172,pol=[cx,24];g.fillStyle=`rgba(255,250,220,${sv})`;g.beginPath();g.arc(pol[0],pol[1],1.5,0,7);g.fill();
  const UMa=[[-22,-8],[-16,-6],[-11,-7],[-6,-5],[-4,1],[2,0],[3,-6]],Cas=[[14,10],[19,6],[23,11],[28,7],[32,12]];
  for(const set of [UMa,Cas]){g.strokeStyle=`rgba(180,200,255,${.35*sv})`;g.lineWidth=.4;g.beginPath();set.forEach(([u,v],i)=>{const X=pol[0]+u*Math.cos(th)-v*Math.sin(th),Y=pol[1]+u*Math.sin(th)+v*Math.cos(th)+14;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();
   for(const [u,v] of set){const X=pol[0]+u*Math.cos(th)-v*Math.sin(th),Y=pol[1]+u*Math.sin(th)+v*Math.cos(th)+14;g.fillStyle=`rgba(255,255,255,${sv})`;g.beginPath();g.arc(X,Y,1,0,7);g.fill()}}}
 /* false dawn: a vertical "wolf's tail"; true dawn: light spreading along the horizon */
 if(dir==='east'){const F=p.fajr;
  if(gm>=F-40&&gm<F+4){const k=(gm-(F-40))/40,al=(gm<F-3?.12+.3*Math.sin(Math.min(1,k*1.15)*Math.PI*.9):Math.max(0,.3*(1-(gm-F+3)/7)));
   const zg=g.createLinearGradient(0,hz,0,4);zg.addColorStop(0,`rgba(235,238,255,${al*.6})`);zg.addColorStop(.35,`rgba(235,238,255,${al})`);zg.addColorStop(1,'rgba(235,238,255,0)');g.fillStyle=zg;
   g.beginPath();g.moveTo(cx-14,hz-2);g.lineTo(cx-2,6);g.lineTo(cx+8,6);g.lineTo(cx+12,hz-2);g.fill();g.fillStyle='rgba(6,8,24,.55)';g.fillRect(0,hz-6,160,6)}
  if(gm>=F-3&&morning&&a<-1){const k=Math.max(0,Math.min(1,(gm-F+3)/45)),h=3+16*k;const tg=g.createLinearGradient(0,hz,0,hz-h);tg.addColorStop(0,`rgba(240,242,255,${.45+.4*k})`);tg.addColorStop(1,'rgba(240,242,255,0)');g.fillStyle=tg;g.fillRect(0,hz-h,160,h)}}
 /* red twilight after sunset (west) */
 if(dir==='west'&&!morning&&a<0&&a>-18){const r=a>-6?1:Math.max(0,(a+17)/11);const h=4+10*r;const rg=g.createLinearGradient(0,hz,0,hz-h);rg.addColorStop(0,`rgba(210,40,36,${.65*r})`);rg.addColorStop(1,'rgba(210,40,36,0)');g.fillStyle=rg;g.fillRect(0,hz-h,160,h)}
 /* the sun (only where it really is) */
 let sunX=null;if(a>-1.5){if(dir==='east'&&morning)sunX=cx+Math.max(-12,Math.min(40,(gm-p.rise)*.2));if(dir==='west'&&!morning)sunX=cx-Math.max(-12,Math.min(40,(p.set-gm)*.2));
  if(sunX!=null){const sy=hz-a*2.6;const sg=g.createRadialGradient(sunX,sy,0,sunX,sy,16);sg.addColorStop(0,'rgba(255,240,180,.9)');sg.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=sg;g.beginPath();g.arc(sunX,sy,16,0,7);g.fill();g.fillStyle=a<4?'#ffb15a':'#fff2c0';g.beginPath();g.arc(sunX,sy,4.6,0,7);g.fill()}}
 /* the moon in the east (rising half) or the west (setting half) */
 {const m=moonAt(gm);if(m.alt>-1&&((dir==='east'&&m.H<0)||(dir==='west'&&m.H>0))){const mx=cx+(dir==='east'?1:-1)*Math.max(-30,Math.min(30,(Math.abs(m.H)-60)*.6)),my=hz-m.alt*2.6;if(my>4)moonDisk(mx,my,dir==='west'&&m.age<5?3.6:3,m.age)}}
 /* sea or hills */
 if(dir==='north'){g.fillStyle=a>0?'#3f6a3a':'#0e1a14';g.beginPath();g.moveTo(0,hz);for(let x=0;x<=160;x+=10)g.lineTo(x,hz-4-4*Math.sin(x/19)-3*Math.sin(x/7));g.lineTo(160,100);g.lineTo(0,100);g.fill()}
 else{const sc=mixc(bot,[10,30,60],.55);g.fillStyle=rgb(sc);g.fillRect(0,hz,160,40);g.fillStyle=`rgba(255,255,255,${a>0?.25:.08})`;for(let i=0;i<24;i++){const x=(i*37+t/40)%160,y=hz+3+(i*7)%22;g.fillRect(x,y,3,.6)}
  if(sunX!=null&&a>-1){g.fillStyle='rgba(255,200,120,.5)';for(let y=hz+1;y<hz+26;y+=2.2)g.fillRect(sunX-3+Math.sin(y+t/200)*1.5,y,6,.8)}}
 g.restore();lensRing(cx,cy,R);
 g.fillStyle='rgba(20,15,10,.75)';g.fillRect(2,2,44,9);g.fillStyle='#ffe9a8';g.font='bold 4.6px sans-serif';g.textAlign='left';g.fillText(tr(dir==='north'?`North`:dir==='east'?`East`:`West`)+' · '+HM(gm),4,8.2)}}
function lensRing(cx,cy,R){g.strokeStyle='#b8892e';g.lineWidth=3;g.beginPath();g.arc(cx,cy,R+1,0,7);g.stroke();g.strokeStyle='#6a4a18';g.lineWidth=1;g.beginPath();g.arc(cx,cy,R+2.6,0,7);g.stroke()}
function moonPhaseName(age){return age<1.5||age>28?`new moon (not visible)`:age<6.5?`a waxing crescent (hilal)`:age<8.5?`the first quarter`:age<13.8?`a waxing gibbous moon`:age<15.8?`the full moon (al-badr)`:age<21?`a waning gibbous moon`:age<23?`the last quarter`:`a waning crescent`}
function scopeText(dir,st){const gm=G.gm,p=GPT(),a=sunAt(gm).alt,T=HM;
 if(st.moon){const m=moonAt(gm);if(m.alt<=1)return fmt(`The moon is below the horizon right now. Tonight's moon is {n}, day {d} of the lunar month.`,{n:tr(moonPhaseName(m.age)),d:Math.floor(m.age)+1});
  return fmt(`The moon: {n} — day {d} of the lunar month. "And the moon — We have measured out its phases, until it returns like an old, curved palm stalk." (36:39) The Islamic months follow it: Ramadan begins with the new crescent.`,{n:tr(moonPhaseName(m.age)),d:Math.floor(m.age)+1})}
 if(dir==='north'){if(a<-12)return `Thousands of stars! The North Star stays still while all the others turn slowly around it through the night. "And by the stars they find their way." (16:16) "In the creation of the heavens and the earth... are signs for people of understanding." (3:190)`;
  if(a<-1)return `Twilight: only the brightest stars show over the hills. Soon the sky will be full — or empty — depending on whether night is coming or going.`;
  return `A blue sky. The stars are still there — the sun's light simply hides them. The telescope points north, so we never look at the sun (never look at the sun through a telescope!). For the time of Dhuhr and Asr, use the shadow stick next to it.`}
 if(dir==='east'){const F=p.fajr;
  if(gm>=F-40&&gm<F-3)return fmt(`A thin column of pale light rises straight up from the horizon, like a wolf's tail — and under it the horizon is still dark. This is the FALSE dawn (al-fajr al-kadhib): it is not yet Fajr, and the fasting person may still eat. True Fajr today: {f}.`,{f:T(F)});
  if(gm>=F-3&&gm<F+25)return fmt(`Now a white light spreads sideways, all along the horizon: the TRUE dawn (al-fajr as-sadiq). Fajr time has begun ({f}), and the fast begins. The Prophet ﷺ said: "Let not the vertical whiteness stop your suhoor, until it spreads like this" — and he spread his hands sideways. (Muslim 1094)`,{f:T(F)});
  if(gm>=F+25&&gm<p.rise-2)return fmt(`The light grows and the stars fade one by one. Fajr time continues until sunrise ({s}).`,{s:T(p.sunrise)});
  if(gm>=p.rise-2&&gm<p.rise+25)return fmt(`The sun rises out of the sea! Fajr time has ended (official sunrise: {s}). "By the sun and its brightness." (91:1)`,{s:T(p.sunrise)});
  if(morning(gm))return `Daylight over the sea. The sun climbs towards the south. For Dhuhr and Asr, watch the shadow stick on Lookout Hill.`;
  if(a>-12)return `Evening: the eastern sky darkens first — the shadow of the earth rises over the sea. For the sunset, go to Cap Spartel in the west.`;
  return fmt(`Night over the eastern sea. In the last part of the night, watch here: first the false dawn (from about {a}), then the true dawn ({f}).`,{a:T(F-40),f:T(F)})}
 const Sx=p.set,M=p.maghrib,I=p.isha,mm=moonAt(gm);
 if(gm<Sx-60&&gm>p.rise)return fmt(`The sun is still high. This evening, watch it set into the Atlantic here: Maghrib today is at {m}.`,{m:T(M)});
 if(gm>=Sx-60&&gm<Sx-2)return fmt(`The sun sinks lower and turns golden, then orange, towards the ocean. Sunset in a few minutes — Maghrib at {m}.`,{m:T(M)});
 if(gm>=Sx-2&&gm<Sx+4)return fmt(`The sun touches the sea... and disappears. The sun has set: Maghrib time begins ({m}), and the fasting person breaks the fast.`,{m:T(M)});
 if(gm>=Sx+4&&gm<I)return fmt(`After the sunset, a red glow lies along the horizon: the red twilight (ash-shafaq al-ahmar). Maghrib time lasts while it is there (Muslim 612). When it disappears, Isha begins ({i}).`,{i:T(I)});
 if(gm>=I&&gm<I+30)return fmt(`The red twilight has disappeared, and the stars appear one by one: Isha time has begun ({i}).`,{i:T(I)})+(mm.alt>0&&mm.age<5&&mm.H>0?' '+tr(`A thin crescent hangs low in the west: a new lunar month has begun!`):'');
 if(!morning(gm)||gm<p.fajr)return `Night over the Atlantic. The lighthouse of Cap Spartel sweeps the dark sea. In the evening, come back for the sunset and the red twilight.`;
 return fmt(`Morning: the western sky is pale and clear. The sunset here is at about {s} — Maghrib at {m}.`,{s:T(Sx),m:T(M)})}
function morning(gm){return gm<GPT().zawal}
async function watchTime(n){hideDlg();for(let i=0;i<n;i++){advanceBy(1);await sleep(60)}}
async function useScope(dir){initClock();const st={dir,moon:0};await fadeOut();setCut(lensScene(st));await fadeIn();
 for(;;){await say(RAW(tr(scopeText(dir,st))));const opts=[`Keep watching (time passes)`];if(dir==='north')opts.push(st.moon?`Look at the stars again`:`Find the moon`);opts.push(`Stop looking`);
  const i=await ask(RAW(fmt(tr('Game time {t}'),{t:HM(G.gm)})),opts);if(i===0)await watchTime(30);else if(dir==='north'&&i===1)st.moon=!st.moon;else break}
 await fadeOut();setCut(null);await fadeIn()}
N('scopeE',{obj:'scope',at:()=>['eastcape',9,5],talk:()=>useScope('east')});
N('scopeW',{obj:'scope',at:()=>['westcape',6,6],talk:()=>useScope('west')});
