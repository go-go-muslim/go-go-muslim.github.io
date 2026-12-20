/* src/lessons/prayer-training.js
   Prayer training: conditions (Uncle Bilal) and the prayer itself (Imam Yusuf).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- PART A: before the prayer (Uncle Bilal) ---------- */
async function trainPurity(){PR.view='fig';PR.pose='stand';PR.opt={};PR.hl=[];PR.title=`Before the prayer: the conditions`;PR.sub='';
 await fadeOut();setCut(prScene());await fadeIn();
 await say(`Before the prayer even begins, some conditions must be met. Let's go through them one by one: purity, clean clothes and place, covering yourself, the right time, the qibla, and the intention.`,BIL);
 /* 1. wudu with highlights */
 PR.title=`1 · Wudu (ablution)`;
 const steps=[`Intention in the heart, and say "Bismillah"`,`Wash the hands, three times`,`Rinse the mouth, three times`,`Rinse the nose, three times`,`Wash the face, three times`,`Wash the arms up to the elbows, right first`,`Wipe the head with wet hands, then the ears`,`Wash the feet up to the ankles, right first`];
 const H=[[{p:[73,32],r:6,label:`Heart`}],[{p:[71,55],r:5,label:`Hands`}],[{p:[78,23],r:3.5,label:`Mouth`}],[{p:[79,20],r:3.5,label:`Nose`}],[{p:[76,20],r:7,label:`Face`}],[{p:[70,48],r:8,label:`Arms to the elbows`}],[{p:[72,13],r:6,label:`Head`},{p:[69,21],r:3,label:`Ears`,ly:22}],[{p:[72,86],r:6,label:`Feet to the ankles`}]];
 const extra=[`Wash your hair with shampoo`,`Start with the feet`,`Drink a glass of water`];
 for(let i=0;i<steps.length;i++){PR.hl=[];let opts=[steps[i],pick(steps.slice(i+1).concat(extra)),pick(extra)];opts=[...new Set(opts)];if(opts.length<3)opts.push(extra.find(e=>!opts.includes(e)));opts.sort(()=>R()-.5);
  await quiz(fmt(i?'Step {a} of {b}: what comes next?':'Step {a} of {b}: what comes first?',{a:i+1,b:steps.length}),opts,opts.indexOf(steps[i]),null,i?`Not yet! In wudu we follow the order Allah mentions in Surah al-Ma'idah (5:6). What comes next?`:`Not yet! In wudu we follow the order Allah mentions in Surah al-Ma'idah (5:6). What comes first?`,BIL);
  hl(H[i]);await toast(RAW('✓ '+tr(steps[i])),1300)}
 PR.hl=[];await say(`The four parts Allah commands in 5:6 are obligatory: the face, the arms to the elbows, wiping the head, and the feet to the ankles. The rest is Sunnah. "Purity is half of faith." (Muslim 223)`,BIL);
 /* 2. clean body, clothes and place */
 PR.title=`2 · Clean body, clothes and place`;
 await quiz(`Hamza's shirt got splashed with something impure (najasa). Before praying, he should...`,[`Pray anyway — nobody will notice.`,`Wash the stain or put on clean clothes.`,`Just spray some perfume on it.`],1,`Right. The body, the clothes and the place of prayer must be clean — that's why we pray on a clean mat.`,`Allah sees what people don't. Purity is a condition of the prayer.`,BIL);
 /* 3. covering */
 PR.title=`3 · Covering the body ('awrah)`;
 await quiz(`What should Hamza wear to pray?`,[`Clean clothes that cover at least from the navel to the knees.`,`Only his swimming shorts.`,`It doesn't matter at all.`],0,`Yes. For boys and men: at least from the navel to the knees. For girls and women: the whole body except the face and the hands. Wearing your best clothes is even better (7:31).`,`Covering the body properly is a condition of the prayer.`,BIL);
 /* 4. time */
 PR.title=`4 · The prayer time`;PR.view='sky';PR.extra=skyTime('dawn');
 await quiz(`The sky is getting light but the sun hasn't risen yet. Which prayer's time is it?`,[`Fajr`,`Dhuhr`,`Isha`],0,null,`Look again: it's before sunrise — the dawn prayer.`,BIL);
 PR.extra=skyTime('sunset');
 await quiz(`The sun has just set and the sky is still red. Which prayer's time is it?`,[`Asr`,`Maghrib`,`Isha`],1,null,`Maghrib means "sunset" — its time starts right after the sun sets.`,BIL);
 await quiz(`Can Hamza pray Dhuhr before its time has started?`,[`Yes, to get it done early.`,`No — each prayer has its own time.`],1,`Exactly: "Prayer has been prescribed for the believers at fixed times." (4:103) The game's adhan follows the real times of your city.`,`A prayer prayed before its time is not valid. Think again.`,BIL);
 /* 5. qibla */
 PR.title=`5 · Facing the qibla`;PR.view='compass';const st={a:0,q:qiblaBearing(),show:false};PR.extra=compassScene(st);
 await say(`We face the Kaaba in Makkah. From where you live (your city in Settings), Makkah lies towards the east — a little to the south. Turn the prayer mat to face it!`,BIL);
 for(let tries=0;;tries++){const i=await ask(fmt('The mat points to {a}°. Turn it?',{a:Math.round(st.a)}),[`↺ Turn left`,`↻ Turn right`,`✓ Pray this way`],BIL);if(window.__TEST){st.show=true;break}
  if(i===0)st.a=(st.a+345)%360;else if(i===1)st.a=(st.a+15)%360;else{const d=Math.abs(((st.a-st.q)+540)%360-180);
   if(d<=22){st.show=true;sfx('ok');await say(fmt(`Well done! The qibla from here is about {q}°. A small difference doesn't matter — what counts is facing the direction of the Kaaba (2:144).`,{q:Math.round(st.q)}),BIL);break}
   sfx('no');G.mistakes++;await say(tries>1?fmt(`Hint: the qibla is at about {q}°. East is 90°.`,{q:Math.round(st.q)}):`Not quite — Makkah is towards the east, slightly south. Keep turning!`,BIL)}}
 /* 6. intention */
 PR.view='fig';PR.title=`6 · The intention (niyya)`;hl([{p:[73,32],r:6,label:`Heart`}]);
 await quiz(`Where is the intention for the prayer made?`,[`In the heart: you know which prayer you are about to pray.`,`You must shout it out loud.`,`You don't need any intention.`],0,`Yes. "Actions are only by intentions." (Bukhari 1) The niyya is in the heart — you simply know you are praying, say, the two rak'ahs of Fajr.`,`The intention is a decision of the heart.`,BIL);
 PR.hl=[];await fadeOut();setCut(null);await fadeIn()}

/* ---------- PART B: the prayer itself (Imam Yusuf) ---------- */
async function trainPrayer(){PR.view='fig';PR.pose='stand';PR.from=null;PR.opt={};PR.hl=[];PR.title=`The prayer, step by step`;PR.sub='';
 await fadeOut();setCut(prScene());await fadeIn();
 await say(`Now the prayer itself. Watch each position closely — the yellow circles show what matters most. Then I'll test you.`,IMM);
 /* takbir */
 PR.title=`Takbirat al-ihram`;PR.sub=`Allāhu Akbar`;PR.opt={hand:'open'};await toPose('takbir');hl([{p:[77,25],r:6,label:`Hands up to the shoulders or ears`}]);
 await say(`We enter the prayer by raising the hands to the shoulders or the ears, palms towards the qibla, and saying "Allahu Akbar" — Allah is the Greatest. (Bukhari 735)`,IMM);
 await quiz(`What do you say to enter the prayer?`,[`Bismillah`,`Allahu Akbar`,`Subhanallah`],1,null,`The prayer opens with the takbir: "Allahu Akbar".`,IMM);
 /* standing, hands */
 PR.title=`Al-qiyam (standing)`;PR.sub='';PR.opt={};PR.hl=[];await toPose('qiyam');hl([{p:[78,41],r:6,label:`Right hand over the left`},{p:[90,24],r:5,label:`Eyes on the place of sujud`,lx:96,ly:20}]);
 await say(`Stand calmly, looking at the place where your forehead will touch the ground. The Prophet ﷺ placed his right hand over his left. (Muslim 401)`,IMM);
 picks((i,x)=>chestHands(x,52,i));PR.hl=[];
 await quiz(`Which picture shows the hands placed as in the hadith?`,[`A`,`B`,`C`],0,`Correct: the right hand over the left. (Many Malikis in Morocco pray with their arms at their sides — both practices are known. Follow your teacher.)`,[``,`Look carefully: in B the LEFT hand is on top.`,`In C the arms are crossed up on the shoulders — that's not it.`],IMM);
 PR.view='fig';
 /* Fatiha */
 PR.title=`Al-Fatiha`;PR.sub=`Al-ḥamdu lillāhi rabbi l-ʿālamīn`;PR.hl=[];
 await say(`In every rak'ah we recite al-Fatiha. "There is no prayer for whoever does not recite the Opening of the Book." (Bukhari 756) Let's put it in order.`,IMM);
 await say(RAW(tr(recite(FATIHA[0]))+mean(FATIHA[0])),IMM);
 await orderChallenge(FATIHA,`Which verse comes next?`,IMM,async i=>{PR.sub=FATIHA[i][1];await say(RAW(tr(recite(FATIHA[i]))+mean(FATIHA[i])),IMM)});
 await say(`Then we say "Amin", and in the first two rak'ahs we add another surah — for example al-Ikhlas.`,IMM);
 /* ruku */
 PR.title=`Ar-rukuʿ (bowing)`;PR.sub=`Subḥāna Rabbiya l-ʿAẓīm`;await toPose('ruku',800);
 hl([{p:[78,51],r:7,label:`Back straight and level`},{p:[71,66],r:5,label:`Hands on the knees`,ly:70}]);
 await say(`Saying "Allahu Akbar", bow until your back is straight and level, hands firmly on the knees, and say "Subhana Rabbiya l-'Azim" — Glory be to my Lord, the Most Great. (Muslim 772)`,IMM);
 picks((i,x)=>miniFig(['rukuHigh','ruku','rukuRound'][i],x,80,.6));PR.hl=[];
 await quiz(`Which picture shows a correct ruku'?`,[`A`,`B`,`C`],1,null,[`In A he has barely bent down.`,``,`In C the back is rounded and the head hangs down.`],IMM);
 PR.view='fig';
 /* rising */
 PR.title=`Al-iʿtidal (rising)`;PR.sub=`Samiʿa Llāhu li-man ḥamidah`;await toPose('itidal',800);hl([{p:[70,40],r:9,label:`Stand up straight and still`}]);
 await quiz(`While rising from ruku', what do you say?`,[`Allahu Akbar`,`Sami'a Allahu liman hamidah`,`As-salamu 'alaykum`],1,`Yes: "Allah hears the one who praises Him." Then, standing straight: "Rabbana wa laka l-hamd" — Our Lord, all praise is Yours. (Bukhari 796)`,`Listen to the words above the picture.`,IMM);
 PR.sub=`Rabbanā wa laka l-ḥamd`;await sleep(400);
 /* sujud */
 PR.title=`As-sujud (prostration)`;PR.sub=`Subḥāna Rabbiya l-Aʿlā`;PR.hl=[];PR.opt={hand:'flat'};await toPose('sujud',900);
 const parts=[{p:[97,86],r:5,label:`Forehead and nose`,lx:96,ly:60},{p:[89,87],r:4,label:`Both hands`,lx:104,ly:72},{p:[68,86],r:4.5,label:`Both knees`,lx:56,ly:62},{p:[55,87],r:4.5,label:`Toes of both feet`,lx:4,ly:72}];
 for(let i=0;i<parts.length;i++){hl(parts.slice(0,i+1));sfx('blip');await sleep(650)}
 await quiz(`On how many body parts do we prostrate?`,[`5`,`7`,`9`],1,`Seven: the forehead (with the nose), both hands, both knees and the toes of both feet. (Bukhari 812) We say "Subhana Rabbiya l-A'la" — Glory be to my Lord, the Most High. (Muslim 772)`,`Count again: forehead with nose, two hands, two knees, two feet.`,IMM);
 /* sitting */
 PR.title=`Sitting between the two prostrations`;PR.sub=`Rabbi ghfir lī`;PR.hl=[];PR.opt={};await toPose('jalsa',900);hl([{p:[66,74],r:8,label:`Sit calmly`}]);
 await quiz(`Between the two prostrations, we...`,[`sit up calmly and ask Allah's forgiveness: "Rabbi ghfir li".`,`jump straight into the second prostration.`],0,`Yes. (Abu Dawud 874) Calm in every position is essential: the Prophet ﷺ told a man who rushed his prayer, "Go back and pray, for you have not prayed." (Bukhari 757)`,`Rushing breaks the calm (tuma'nina) that the prayer needs.`,IMM);
 PR.title=`As-sujud (prostration)`;PR.sub=`Subḥāna Rabbiya l-Aʿlā`;PR.hl=[];PR.opt={hand:'flat'};await toPose('sujud',800);await sleep(500);
 /* tashahhud */
 PR.title=`At-tashahhud`;PR.sub=`At-taḥiyyātu lillāh`;PR.opt={finger:1};await toPose('tash',900);
 hl([{p:[87,76],r:5,label:`Right index finger pointing`,ly:62},{p:[78,80],r:4,label:`Hands on the thighs`,lx:8,ly:60}]);
 await say(`In the sitting at the end, put your hands on your thighs. Close the fingers of the right hand and point with the index finger. (Muslim 580)`,IMM);
 picks((i,x)=>kneeHand(x,54,i));PR.hl=[];
 await quiz(`Which picture shows the right hand in the tashahhud?`,[`A`,`B`,`C`],0,null,[``,`In B all the fingers are spread — close them and point only the index.`,`In C it's the thumb that is raised, not the index finger.`],IMM);
 PR.view='fig';PR.hl=[];
 await say(`Now the words of the tashahhud, as Ibn Mas'ud learned them from the Prophet ﷺ. (Bukhari 831)`,IMM);
 await say(recite(TASH[0]),IMM);
 await orderChallenge(TASH,`What comes next in the tashahhud?`,IMM,async i=>{PR.sub=TASH[i][1]});
 await say(`In the last sitting we add the prayer upon the Prophet ﷺ: "Allahumma salli 'ala Muhammad wa 'ala ali Muhammad, kama sallayta 'ala Ibrahim wa 'ala ali Ibrahim, innaka Hamidun Majid..." (Bukhari 3370)`,IMM);
 /* taslim */
 PR.title=`At-taslim`;PR.sub=`As-salāmu ʿalaykum wa raḥmatu llāh`;PR.opt={turn:1};hl([{p:[69,44],r:8,label:`Turn the head to the right`}]);
 await quiz(`How do we end the prayer?`,[`Turn the head to the right saying "As-salamu 'alaykum wa rahmatullah".`,`Simply stand up and walk away.`,`Say "Allahu Akbar" one last time.`],0,`Yes — and many also turn to the left saying it again.`,`The prayer ends with the salam.`,IMM);
 PR.opt={};PR.hl=[];
 /* sorting: pillars, sunnah, recommended */
 PR.title=`Pillars, Sunnah and recommended acts`;PR.sub='';PR.view='fig';await toPose('stand',600);
 await say(`Some parts of the prayer are pillars: without them the prayer isn't valid. Others are Sunnah, and others are recommended. Let's sort them, following the Maliki school taught in Morocco. (Other schools classify a few of them differently — for example, Hanbalis count the tasbih of ruku' as obligatory.)`,IMM);
 const CAT=[`Pillar`,`Sunnah`,`Recommended`];
 const ITEMS=[[`The opening "Allahu Akbar" (takbirat al-ihram)`,0],[`Reciting al-Fatiha`,0],[`The ruku' and the sujud, done calmly`,0],[`The final salam`,0],[`Reciting another surah after al-Fatiha`,1],[`Saying "Sami'a Allahu liman hamidah"`,1],[`The tashahhud`,1],[`Raising the hands with the opening takbir`,2],[`Saying "Subhana Rabbiya l-'Azim" in ruku'`,2]];
 for(const [it,c] of ITEMS){await quiz(RAW(tr(`Pillar, Sunnah or recommended?`)+'\n— '+tr(it)),CAT,c,null,c===0?`Without this one, the prayer is not valid — it's a pillar.`:c===1?`It's a confirmed Sunnah in the Maliki school: very important, but not a pillar.`:`It's recommended: rewarded, but not a pillar.`,IMM)}
 /* full practice */
 PR.title=`Practice: the two rak'ahs of Fajr`;PR.sub='';
 await say(`Last challenge: pray the two rak'ahs of Fajr with me. Choose each next position.`,IMM);
 const SEQ=[[`Takbirat al-ihram`,'takbir',{hand:'open'}],[`Standing: al-Fatiha and a surah`,'qiyam',{}],[`Ruku'`,'ruku',{}],[`Rising: "Sami'a Allahu liman hamidah"`,'itidal',{}],[`Sujud`,'sujud',{hand:'flat'}],[`Sitting: "Rabbi ghfir li"`,'jalsa',{}],[`Second sujud`,'sujud',{hand:'flat'}]];
 const names=SEQ.map(s=>s[0]);
 for(let i=0;i<SEQ.length;i++){const wrong=shuffle(names.filter(n=>n!==names[i]&&n!==`Second sujud`)).slice(0,2);const opts=shuffle([names[i],...wrong]);
  await quiz(fmt(`First rak'ah — step {a}: what comes next?`,{a:i+1}),opts,opts.indexOf(names[i]),null,`Not yet — think about the order of the movements.`,IMM);
  PR.opt=SEQ[i][2];PR.sub=SEQ[i][0];await toPose(SEQ[i][1],700)}
 await toast(tr(`The second rak'ah is the same...`),1400);
 for(const s of SEQ.slice(1)){PR.opt=s[2];PR.sub=s[0];await toPose(s[1],520);await sleep(160)}
 await quiz(`After the second sujud of the second rak'ah, what comes next?`,[`The tashahhud, sitting`,`A third rak'ah`,`Leave the mat`],0,null,`Fajr has only two rak'ahs — so now we sit for the tashahhud.`,IMM);
 PR.opt={finger:1};PR.sub=`At-taḥiyyātu lillāh`;await toPose('tash',700);
 await quiz(`And to finish?`,[`The salam`,`Another sujud`,`The takbir`],0,null,`We end with the salam.`,IMM);
 PR.opt={turn:1};PR.sub=`As-salāmu ʿalaykum wa raḥmatu llāh`;await sleep(900);PR.opt={};
 await fadeOut();setCut(null);PR.title='';await fadeIn()}

/* ---------- preview from the title screen ---------- */
async function salatPreview(){G=freshState();G.preview=1;G.ch=2;G.f.stars=1;G.f.creator=1;G.f.dream=1;loadMap('mosque',6,6,'up');await fadeIn();
 run(async()=>{await say(`PREVIEW — Chapter 2 (normally unlocked after finishing Chapter 1). Uncle Bilal and Imam Yusuf teach Hamza how to pray, step by step.`);
  await trainPurity();await trainPrayer();
  await say(`End of the preview. In the full game, these lessons give the cards "Purity" and "The prayer", and the real adhan of your city starts to play.`);
  location.reload()})}
/* Arabic captions for the transliterated words (and identity in French) */
{const D={'Allāhu Akbar':'اللهُ أكبر','Subḥāna Rabbiya l-ʿAẓīm':'سبحان ربيَ العظيم','Samiʿa Llāhu li-man ḥamidah':'سمع اللهُ لمن حمده','Rabbanā wa laka l-ḥamd':'ربنا ولك الحمد','Subḥāna Rabbiya l-Aʿlā':'سبحان ربيَ الأعلى','Rabbi ghfir lī':'ربِّ اغفر لي','At-taḥiyyātu lillāh':'التحيات لله','As-salāmu ʿalaykum wa raḥmatu llāh':'السلام عليكم ورحمة الله'};for(const v of FATIHA.concat(TASH))D[v[1]]=v[0];for(const k in D){I18N.ar[k]=D[k];I18N.fr[k]=k}}
