/* src/features/daily-life.js
   Daily life on the game clock (chapters 1-3, while Hamza is a child):
   - the day of the week under the clock (Friday = Jumu'ah, Sunday = souk day);
   - school: class is from 9:30 to 11:30 every day except Friday (features/school-day.js). A reminder at 9:20; at 10:30,
     if Hamza has not come, Ammi Hassan the school caretaker arrives on his bicycle and takes him;
   - bedtime: at 20:30 (or a quarter of an hour after Isha, if Isha comes later) a child must be at
     home: Hamza goes home and to bed. Story scenes (always played with adults) are never cut.
   (All files share one scope and load in the order of src/manifest.json.) */
const WDAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const weekday=()=>gameNow().getDay();
const SCHOOL_START=560,SCHOOL_LATE=630,BEDTIME=1230;   /* the reminder at 9:20 when the pupils run in; Ammi Hassan at 10:30 */
const wt=ms=>window.__TEST?Promise.resolve():sleep(ms);
function bedtime(){return Math.max(BEDTIME,GPT().isha+15)}
function schoolToday(){return kid()&&G.ch>=1&&G.ch<=3&&weekday()!==5}

/* ---------- the weekday under the clock ---------- */
{const _hud=drawClockHud;drawClockHud=function(){_hud();if(!G||G.ch<1||G.ch>=6||onTitle||G.gm==null||NOCLOCK.includes(G.map))return;
 const x0=111,y0=23,d=weekday(),txt=tr(WDAYS[d])+(d===0?' · '+tr('souk day'):d===5?' · '+tr("Jumu'ah"):'');
 g.fillStyle='rgba(43,33,53,.82)';g.fillRect(x0,y0,46,6.5);g.fillStyle=d===5?'#9fe0b0':d===0?'#ffd27a':'#dfe6ff';g.font='bold 3.8px sans-serif';g.textAlign='center';
 g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(txt,x0+23,y0+4.8);g.direction='ltr';g.textAlign='left'}}

/* ---------- when daily life may step in ---------- */
function dailyFree(){return G&&!window.__TEST&&!onTitle&&!busy&&!menuOpen&&!CUT&&!battle&&!P.bed&&G.gm!=null&&G.ch>=1&&!NOCLOCK.includes(G.map)&&!GC.pend&&!(G.f&&G.f.escort)}
setInterval(()=>{if(!dailyFree()||!kid()||G.ch>3)return;const gm=G.gm,p=GPT();
 /* bedtime */
 if(!G.f.forestDusk&&(gm>=bedtime()||gm<p.fajr-1)){run(goToBed);return}
 /* school */
 if(!schoolToday()||G.f.lessonDay===G.day)return;
 if(gm>=SCHOOL_START&&gm<SCHOOL_LATE&&G.f.schoolCall!==G.day){G.f.schoolCall=G.day;if(G.map!=='school')toast(`School time! Class is from 9:30 to 11:30 — Ms. Salma is waiting for you.`,3200)}
 else if(gm>=SCHOOL_LATE&&gm<SCHOOL_LATE+60&&G.f.schoolLate!==G.day){G.f.schoolLate=G.day;run(G.map==='school'?teacherCalls:bikeToSchool)}},700);

async function goToBed(){const home=['home','bedroom'].includes(G.map),t=HM(bedtime());
 await say(RAW(home?fmt(`It's {t} — bedtime for children. Hamza says goodnight to his family.`,{t}):fmt(`It's {t}! Children must be home at night. Hamza hurries back home — Mom and Dad are waiting for him.`,{t})));
 await sleepNight()}
async function teacherCalls(){await say(`Hamza! Class started at 9:30 — come and sit down, quickly.`,`Ms. Salma`);await teacherTalk()}

/* ---------- Ammi Hassan and his bicycle ---------- */
const HASSAN=`Ammi Hassan`,LK_HASSAN={f:28};
function bikeBell(d=0){tone(2093,.16,'sine',.07,d);tone(2637,.2,'sine',.05,d+.04);tone(2093,.16,'sine',.07,d+.28);tone(2637,.2,'sine',.05,d+.32)}
function schoolBell(){for(let i=0;i<18;i++)tone(i%2?1046:880,.07,'square',.035,i*.08)}
function stV(st,k){const a=st.an[k];if(!a)return st[k];const e=Math.min(1,(clock-a.t0)/a.d);return a.f+(a.t-a.f)*e}
async function stTo(st,k,to,ms){st.an[k]={f:stV(st,k),t:to,t0:clock,d:Math.max(1,ms)};await wt(ms);st[k]=to;delete st.an[k]}
function drawBike(x,y,rider,hamza){g.strokeStyle='#2b2135';g.lineWidth=1.6;for(const wx of [x-13,x+13]){g.beginPath();g.arc(wx,y,8,0,7);g.stroke();g.strokeStyle='#8a8f99';g.lineWidth=.5;for(let a=0;a<6;a++){const r=a*Math.PI/3+clock/90;g.beginPath();g.moveTo(wx,y);g.lineTo(wx+Math.cos(r)*7.5,y+Math.sin(r)*7.5);g.stroke()}g.strokeStyle='#2b2135';g.lineWidth=1.6}
 g.strokeStyle='#c0392b';g.lineWidth=1.8;g.beginPath();g.moveTo(x-13,y);g.lineTo(x-2,y-9);g.lineTo(x+9,y-9);g.lineTo(x+13,y);g.moveTo(x-2,y-9);g.lineTo(x+2,y);g.lineTo(x-13,y);g.moveTo(x+2,y);g.lineTo(x+9,y-9);g.stroke();
 g.strokeStyle='#2b2135';g.lineWidth=1.2;g.beginPath();g.moveTo(x-11,y-13);g.lineTo(x-9,y-9);g.moveTo(x-14,y-13);g.lineTo(x-8,y-13);g.stroke();
 g.fillStyle='#2b2135';g.fillRect(x+6,y-11,6,1.6);g.fillStyle='#6b4a2f';g.fillRect(x+11,y-11,8,1.6);
 if(rider){const c=charImg(LK_HASSAN,'left',false,0,1);if(c)g.drawImage(c,x+1,y-36,c.width,c.height)}
 if(hamza){const c=charImg(playerLook(),'left',false,0,1);if(c)g.drawImage(c,x+11,y-34,c.width,c.height)}}
function bubbleAt(x,y,txt){g.font='bold 6px sans-serif';const w=g.measureText(txt).width+8;const bx=Math.max(2,Math.min(158-w,x-w/2));
 g.fillStyle='#fff';g.strokeStyle='#2b2135';g.lineWidth=.8;g.beginPath();g.rect(bx,y,w,11);g.fill();g.stroke();g.beginPath();g.moveTo(x-3,y+11);g.lineTo(x+3,y+11);g.lineTo(x,y+15);g.closePath();g.fill();g.stroke();
 g.fillStyle='#2b2135';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(txt,bx+w/2,y+7.8);g.direction='ltr';g.textAlign='left'}
function bikeScene(st){return _t=>{const day=sunAt(G.gm).alt>0;
 g.fillStyle=day?'#9fd3f2':'#4a5a8a';g.fillRect(0,0,160,144);
 for(const [x,w,h,c] of [[0,34,40,'#e8c9a0'],[36,30,52,'#f0d8b4'],[68,40,44,'#e4bd94'],[110,50,56,'#efd2ac']]){g.fillStyle=c;g.fillRect(x,96-h,w,h);g.fillStyle='#b8573a';g.fillRect(x-1,96-h-4,w+2,5);
  g.fillStyle='#5a7fa8';for(let i=x+5;i<x+w-6;i+=12)g.fillRect(i,96-h+10,6,7)}
 g.fillStyle='#c9b9a0';g.fillRect(0,96,160,8);g.fillStyle='#8f8a80';g.fillRect(0,104,160,40);g.fillStyle='#f1e6c8';for(let x=((-clock/30)%20+20)%20-20;x<160;x+=20)g.fillRect(x,122,10,1.6);
 const bx=stV(st,'bx'),hx=stV(st,'hx');
 if(!st.ride){const c=charImg(playerLook(),'right',false,0);if(c){g.drawImage(c,hx-c.width/2,118-c.height,c.width,c.height);if(st.q)drawEmote('?',hx-5,118-c.height-4,999)}}
 drawBike(bx,128,1,st.ride);
 if(st.bub)bubbleAt(bx+6,62,tr('School! School!'))}}
async function bikeToSchool(){const st={an:{},bx:200,hx:56,ride:0,q:0,bub:0};
 await say(`10:30 already... and Hamza is not at school!`);
 hideDlg();await fadeOut();setCut(bikeScene(st));await fadeIn();
 bikeBell();await stTo(st,'bx',96,1700);bikeBell();
 st.q=1;await wt(1100);st.bub=1;await wt(1700);st.q=0;
 await say(`Hamza! Ms. Salma sent me — the lesson started an hour ago. Hop on!`,HASSAN);
 st.bub=0;await stTo(st,'hx',100,500);st.ride=1;bikeBell();await stTo(st,'bx',-40,1700);
 await fadeOut();setCut(null);loadMap('school',2,6,'up');refreshNpcs(true);schoolBell();await fadeIn();
 await say(`Ah, there you are! Ammi Hassan found you. Don't be late tomorrow, Hamza.`,`Ms. Salma`);
 await teacherTalk()}
