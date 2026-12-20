/* src/features/clock/game-clock.js
   The game clock, day/night light, HUD clock.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   v11 — THE GAME CLOCK: a full day in about an hour, a sky that follows it,
   three telescopes (north / east / west) and the shadow stick
   The real prayer times (adhan pause) still follow your real clock.
   ===================================================================== */
const HM=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')};
function gDate(){if(!G.d0){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((G.day||1)-1));G.d0=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
 if(G.cal==null)G.cal=(G.day||1)-1;const [y,m,dd]=G.d0.split('-').map(Number);return new Date(y,m-1,dd+G.cal,12)}
let _gptK=null,_gpt=null;
function GPT(){const d=gDate(),k=d.toDateString()+S.city+S.method+S.asr+S.lat+S.lon;if(k===_gptK)return _gpt;_gptK=k;
 const r=prayerTimes(d),o={};for(const n in r)o[n]=r[n].getHours()*60+r[n].getMinutes()+r[n].getSeconds()/60;
 const mor=S.method==='morocco';o.zawal=o.dhuhr-(mor?5:1);o.rise=o.sunrise+(mor?5:0);o.set=o.maghrib-(mor?5:0);
 /* solve the sun's declination so that sunrise/sunset of this model match the prayer table exactly */
 const lat=rad(cityInfo().lat),H0=rad((o.zawal-o.rise)*.25);let lo=-24,hi=24;
 for(let i=0;i<40;i++){const dm=(lo+hi)/2,v=Math.sin(lat)*Math.sin(rad(dm))+Math.cos(lat)*Math.cos(rad(dm))*Math.cos(H0)-Math.sin(rad(-.833));if(v>0)hi=dm;else lo=dm}
 o.decl=(lo+hi)/2;o.lat=deg(lat);return _gpt=o}
function sunAt(gm){const p=GPT(),la=rad(p.lat),de=rad(p.decl),H=rad((gm-p.zawal)*.25);
 const alt=deg(Math.asin(Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(H)));
 const azS=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(la)-Math.tan(de)*Math.cos(la));return{alt,azS}}
/* the moon: age from a known new moon, position lagging the sun by ~50 min a day */
function moonAge(){const d=gDate(),t=(d.getTime()+((G.gm||0)-720)*60000-Date.UTC(2000,0,6,18,14))/86400000;return((t%29.530588853)+29.530588853)%29.530588853}
function moonAt(gm){const age=moonAge(),p=GPT(),la=rad(p.lat),de=rad(p.decl*.6),H=rad((gm-p.zawal-age/29.53*1440)*.25);
 return{alt:deg(Math.asin(Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(H))),H:((deg(H)%360)+540)%360-180,age}}
/* ---------- advancing time ---------- */
const GC={last:performance.now(),hold:0};
function initClock(){if(G.gm==null)G.gm=GPT().rise+25;gDate()}
function newDayAwake(){const ilm=G.f.ilmDay===G.day,qur=G.f.quranDay===G.day;
 if(G.day>1||ilm||qur){if(!ilm&&!qur)imanAdd(-3,`no knowledge and no Qur'an today`);else if(qur&&(ilm||!kid()))imanAdd(1,`a day of knowledge and Qur'an`)}
 G.day=(G.day||1)+1;toast(RAW(fmt(tr('Fajr — a new day begins (day {d})'),{d:G.day})),2400);try{saveGame()}catch(e){}}
function advanceBy(min){if(!G||G.gm==null)return;let left=min;
 while(left>0){const p=GPT(),f=p.fajr,step=Math.min(left,G.gm<f?f-G.gm:1440-G.gm);if(step<=0){left=Math.max(0,left-.001);break}
  const before=G.gm;G.gm+=step;left-=step;
  if(before<f&&G.gm>=f&&!GC.sleeping)newDayAwake();
  if(G.gm>=1440){G.gm-=1440;G.cal=(G.cal||0)+1}}}
async function setClock(target,story){if(G.gm==null)initClock();const d=((target-G.gm)%1440+1440)%1440;if(d<1)return;
 if(story){await fadeOut();await say(story);advanceBy(d);await fadeIn()}else advanceBy(d)}
function wakeClock(){initClock();if(G.gm>=GPT().fajr)G.cal=(G.cal||0)+1;G.gm=GPT().fajr+4}
setInterval(()=>{const now=performance.now(),dt=Math.min(1000,now-GC.last)/1000;GC.last=now;
 if(!G||onTitle||G.preview||busy||menuOpen||CUT||GC.hold||(document.hidden))return;const ad=$('#adh');if(ad&&!ad.hidden)return;
 if(G.gm==null)initClock();if(['dream','haram','masa','arafah','mina'].includes(G.map))return;
 advanceBy(dt*1440/((S.daylen||60)*60),true)},200);
/* the village (mosque life, Jumu'ah...) now follows the game clock */
gameNow=function(){if(window.__NOW)return new Date(window.__NOW);if(!G)return new Date();initClock();const d=gDate();d.setHours(0,0,0,0);return new Date(d.getTime()+G.gm*60000)};
/* ---------- light: the sky over the village follows the sun ---------- */
function skyLight(){if(!G||G.gm==null)return null;return sunAt(G.gm).alt}
const NOCLOCK=['dream','haram','masa','arafah','mina'];
function dayTint(m){if(NOCLOCK.includes(G.map))return;const a=skyLight();if(a==null||m.dream)return;const morning=G.gm<GPT().zawal;let c=null;
 if(a<-17)c=[8,12,50,.56];else if(a<-6){const k=(-6-a)/11;c=[14,22,70,.3+.2*k]}else if(a<0){const k=-a/6;c=morning?[120,90,150,.16+.12*k]:[150,70,90,.18+.12*k]}
 else if(a<9){const k=1-a/9;c=morning?[255,196,140,.12*k]:[255,140,60,.18*k]}
 if(!c)return;const indoor=!m.outdoor;g.fillStyle=`rgba(${c[0]},${c[1]},${c[2]},${indoor?c[3]*.45:c[3]})`;g.fillRect(0,0,160,144);
 if(!indoor&&a<-8){const k=Math.min(1,(-a-8)/8);for(let i=0;i<14;i++){const sx=(i*37+11)%160,sy=(i*17)%34;if((i+Math.floor(clock/700))%4){g.fillStyle=`rgba(255,255,255,${.85*k})`;g.fillRect(sx,sy,1,1)}}}}
MAPS.hill.night=false;
/* ---------- HUD clock (under the Iman bar) ---------- */
function nextPrayer(){const p=GPT(),L=[['fajr',p.fajr],['sunrise',p.sunrise],['dhuhr',p.dhuhr],['asr',p.asr],['maghrib',p.maghrib],['isha',p.isha]];for(const [k,v] of L)if(v>G.gm)return[k,v];return['fajr',p.fajr]}
function drawClockHud(){if(!G||G.ch<1||G.ch>=6||onTitle||G.gm==null||NOCLOCK.includes(G.map))return;const x0=111,y0=14,a=sunAt(G.gm).alt,[k,v]=nextPrayer();
 g.fillStyle='rgba(43,33,53,.82)';g.fillRect(x0,y0,46,8);
 if(a>-.8){g.fillStyle='#ffd84a';g.beginPath();g.arc(x0+4,y0+4,2,0,7);g.fill()}else{g.fillStyle='#f3e9b0';g.beginPath();g.arc(x0+4,y0+4,2.1,0,7);g.fill();g.fillStyle='rgba(43,33,53,1)';g.beginPath();g.arc(x0+5.1,y0+3.3,1.8,0,7);g.fill()}
 g.fillStyle='#fff';g.font='bold 4.4px sans-serif';g.textAlign='left';g.fillText(HM(G.gm),x0+8,y0+5.6);g.fillStyle='#ffe9a8';g.font='3.6px sans-serif';g.fillText(pName(k)+' '+HM(v),x0+22,y0+5.4)}
