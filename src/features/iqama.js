/* src/features/iqama.js
   Prayer in congregation, by the game clock:
   - after each adhan the imam waits before the iqama: Fajr 20 min, Dhuhr/Asr/Isha 15 min, Maghrib 10 min;
   - the prayer in congregation lasts 5 minutes;
   - people gather in the mosque from just before the adhan until the prayer ends;
   - if Hamza misses it, a message tells him until when he can still pray it on his own
     (Fajr: until sunrise; Dhuhr: until Asr; Asr: until sunset; Maghrib: until Isha; Isha: until midnight);
   - he can pray on his own on the prayer rug in his bedroom, or in the corner of the mosque.
   (All files share one scope and load in the order of src/manifest.json.) */
const IQAMA={fajr:20,dhuhr:15,asr:15,maghrib:10,isha:15},PRAY_LEN=5,FIVE=['fajr','dhuhr','asr','maghrib','isha'];
const clockHM=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
function prayerWin(k,now){const pt=prayerTimes(now),a=pt[k];return {adhan:a,iqama:new Date(+a+IQAMA[k]*60000),end:new Date(+a+(IQAMA[k]+PRAY_LEN)*60000)}}
function prayDeadline(k,now){const pt=prayerTimes(now);
 if(k==='fajr')return pt.sunrise;if(k==='dhuhr')return pt.asr;if(k==='asr')return pt.maghrib;if(k==='maghrib')return pt.isha;
 const nf=new Date(+pt.fajr+864e5);return new Date(+pt.maghrib+(nf-pt.maghrib)/2)}
const DEADLINE_WHEN={fajr:`before sunrise`,dhuhr:`when Asr begins`,asr:`before sunset`,maghrib:`when Isha begins`,isha:`before midnight`};
/* the mosque is busy from 5 minutes before the adhan until the end of the prayer */
mosqueTime=function(){if(G.ch>=5||['dream','haram','masa','arafah','mina'].includes(G.map))return null;const now=gameNow(),pt=prayerTimes(now);
 if(now.getDay()===5){const d=(now-pt.dhuhr)/60000;if(d>-50&&d<50)return 'jumua'}
 for(const k of FIVE){const d=(now-pt[k])/60000;if(d>-5&&d<IQAMA[k]+PRAY_LEN)return k}return null};
const prayedKey=(p,k)=>p+k+gameNow().toDateString();
congregation=async function(k){const I=IMM2;
 if(!has('salat')){await say(`It's prayer time. Watch how we pray, Hamza — soon Uncle Bilal and I will teach you.`,I);return}
 const key=prayedKey('c',k);if(G.f[key]){await say(`May Allah accept our prayer, Hamza.`,I);return}
 const w=prayerWin(k,gameNow()),wait=(w.iqama-gameNow())/60000;
 if(wait>.5){await say(RAW(fmt(`The iqama for {p} is at {t} — in {n} minutes. Pray the sunnah or make dhikr while we wait.`,{p:RAW(pName(k)),t:clockHM(w.iqama),n:Math.ceil(wait)})),I);
  if(await ask(`Wait in the mosque for the iqama?`,[`Yes, wait`,`Not now`]))return;
  await fadeOut();advanceBy(Math.ceil(wait));await fadeIn();
  await say(`Uncle Bilal calls the iqama. Everyone stands up and fills the rows.`)}
 else if(await ask(`The prayer is starting. Join the row?`,[`Yes, join the prayer`,`Not now`]))return;
 const n={fajr:2,maghrib:3}[k]||4,st={place:'mosque',rows:3,pose:'stand',an:{},gap:1.3,cap:RAW(pName(k))};
 await fadeOut();setCut(rowsScene(st));await fadeIn();
 await say(`Straighten your rows and stand close together. (al-Bukhari 719)`,I);await stTo(st,'gap',1,900);
 await playRows(st,rakahSeq(n));
 await fadeOut();setCut(null);const left=(w.end-gameNow())/60000;if(left>0)advanceBy(Math.ceil(left));await fadeIn();
 G.f[key]=1;G.f[prayedKey('p',k)]=1;imanAdd(2,`praying in congregation`);await heal(`"Prayer in congregation is twenty-seven times better than praying alone." (Bukhari 645)`)};
/* praying on one's own: the prayer whose time has come and not yet ended */
function duePrayer(){const now=gameNow(),pt=prayerTimes(now);let due=null;
 for(const k of FIVE)if(now>=pt[k]&&now<prayDeadline(k,now))due=k;
 if(!due){const nf=new Date(+pt.fajr);if(now<pt.fajr){const y=new Date(+now-864e5);if(now<prayDeadline('isha',y)&&now>=prayerTimes(y).isha)due='isha'}}
 return due}
async function prayAlone(){if(!has('salat')){await say(`A prayer rug. Soon Uncle Bilal and Imam Yusuf will teach Hamza how to pray.`);return}
 const k=duePrayer();
 if(!k){const pt=prayerTimes(gameNow()),nx=FIVE.find(p=>pt[p]>gameNow())||'fajr';await say(RAW(fmt(`No prayer is due right now. The next one is {p} at {t}.`,{p:RAW(pName(nx)),t:clockHM(pt[nx])})));return}
 if(G.f[prayedKey('p',k)]){await say(RAW(fmt(`Hamza has already prayed {p}. Alhamdulillah!`,{p:RAW(pName(k))})));return}
 const n={fajr:2,maghrib:3}[k]||4;
 if(await ask(RAW(fmt(`Pray {p} now ({n} rak'ahs)?`,{p:RAW(pName(k)),n})),[`Yes`,`Not now`]))return;
 await fadeOut();await say(RAW(fmt(`Hamza faces the qibla and prays {p} calmly, on his own.`,{p:RAW(pName(k))})));advanceBy(5);await fadeIn();
 G.f[prayedKey('p',k)]=1;imanAdd(1,`praying on time`);
 await say(`"The deed most loved by Allah is the prayer offered on time." (al-Bukhari 527)`)}
/* the prayer rugs: one in Hamza's bedroom, one in the corner of the mosque */
Object.assign(A2,{rugPray:[391,449,36,64]});
ARTP.then(()=>loadImg('atlas2','art/atlas2.png')).then(()=>{if(IMG.atlas2)SP.rugPray=cutA2('rugPray')});
const rugDraw=(x,y)=>{const c=SP.rugPray;if(c)g.drawImage(c,x+2,y-6,12,21)};
N('prayRugHome',{still:1,draw:()=>{},at:()=>['bedroom',9,4,'down'],talk:()=>prayAlone()});   /* the green rug painted in the bedroom */
N('prayRugMosque',{still:1,draw:rugDraw,at:()=>mosqueTime()?null:['mosque',12,7,'down'],talk:()=>prayAlone()});
/* the missed-prayer message, once, soon after the prayer in congregation has ended */
setInterval(()=>{if(!dailyFree()||G.ch<1||G.ch>4||!has('salat'))return;const now=gameNow();
 for(const k of FIVE){if(k==='dhuhr'&&now.getDay()===5)continue;const w=prayerWin(k,now),dl=prayDeadline(k,now);
  if(now<w.end||now>=dl||(now-w.end)/60000>60)continue;
  if(G.f[prayedKey('c',k)]||G.f[prayedKey('p',k)]||G.f[prayedKey('m',k)])continue;
  G.f[prayedKey('m',k)]=1;
  run(async()=>{sfx('no');await say(RAW(fmt(`You missed the {p} prayer in congregation at the mosque. You can still pray it before {t} ({when}) — on the prayer rug in your bedroom, or in the corner of the mosque.`,{p:RAW(pName(k)),t:clockHM(dl),when:RAW(tr(DEADLINE_WHEN[k]))})))});return}},1500);
