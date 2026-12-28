/* src/lessons/prayer-training.js
   Prayer training: conditions (Uncle Bilal) and the prayer itself (Imam Yusuf).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- PART A: before the prayer (Uncle Bilal) ---------- */
async function trainPurity(){PR.dress='casual';PR.view='fig';PR.pose='stand';PR.opt={};PR.hl=[];PR.title=`Before the prayer: the conditions`;PR.sub='';
 await fadeOut();setCut(prScene());await fadeIn();
 await say(`Before the prayer even begins, some conditions must be met. Let's go through them one by one: purity, clean clothes and place, covering yourself, the right time, the qibla, and the intention.`,BIL);
 /* 1. wudu: its own animated scene (lessons/wudu-scene.js) */
 await say(`First, purity. Come to the wudu corner — sit down, and show me how you make wudu, step by step.`,BIL);
 await wuduLesson();
 PR.view='fig';PR.pose='stand';PR.hl=[];PR.title=`1 · Wudu (ablution)`;
 await say(`The four parts Allah commands in 5:6 are obligatory: the face, the arms to the elbows, wiping the head, and the feet to the ankles. The rest is Sunnah. "Purity is half of faith." (Muslim 223)`,BIL);
 /* 2. clean body, clothes and place */
 PR.title=`2 · Clean body, clothes and place`;
 await quiz(`Hamza's shirt got splashed with something impure (najasa). Before praying, he should...`,[`Pray anyway — nobody will notice.`,`Wash the stain or put on clean clothes.`,`Just spray some perfume on it.`],1,`Right. The body, the clothes and the place of prayer must be clean — that's why we pray on a clean mat.`,`Allah sees what people don't. Purity is a condition of the prayer.`,BIL);
 /* 3. covering */
 PR.title=`3 · Covering the body ('awrah)`;
 await quiz(`What should Hamza wear to pray?`,[`Clean clothes that cover at least from the navel to the knees.`,`Only his swimming shorts.`,`It doesn't matter at all.`],0,`Yes. For boys and men: at least from the navel to the knees. For girls and women: the whole body except the face and the hands. Wearing your best clothes is even better (7:31).`,`Covering the body properly is a condition of the prayer.`,BIL);
 /* 4. time */
 PR.title=`4 · The prayer time`;PR.view='sky';PR.extra=skyTime('dawn');
 await say(`Each prayer has its own time, announced by the adhan: "Prayer has been prescribed for the believers at fixed times." (4:103) You will learn the five times little by little at the mosque.`,BIL);
 /* 5. qibla, then the white qamis and kufi (lessons/qibla-scene.js) */
 await qiblaLesson();
 /* 6. intention */
 PR.view='fig';PR.title=`6 · The intention (niyya)`;hl([{p:[73,32],r:6,label:`Heart`}]);
 await quiz(`Where is the intention for the prayer made?`,[`In the heart: you know which prayer you are about to pray.`,`You must shout it out loud.`,`You don't need any intention.`],0,`Yes. "Actions are only by intentions." (Bukhari 1) The niyya is in the heart — you simply know which prayer you are praying — for example, the two rak'ahs that greet the mosque.`,`The intention is a decision of the heart.`,BIL);
 /* tahiyyat al-masjid: what Hamza will practise with the Imam */
 await say(`One more Sunnah, Hamza: whenever you enter a mosque, before you sit down, pray two rak'ahs to greet it — tahiyyat al-masjid. (al-Bukhari 444) Go to Imam Yusuf: you will practise them with him.`,BIL);
 PR.hl=[];await fadeOut();setCut(null);await fadeIn()}

/* ---------- PART B: the prayer itself (Imam Yusuf) ---------- */
async function trainPrayer(){PR.dress='qamis';PR.view='fig';PR.pose='stand';PR.from=null;PR.opt={};PR.hl=[];PR.title=`The prayer, step by step`;PR.sub='';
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
 PR.title=`Al-qiyam (standing)`;PR.sub='';PR.hl=[];
 await say(`Standing, we recite al-Fatiha in every rak'ah — "There is no prayer for whoever does not recite the Opening of the Book." (Bukhari 756) — then another surah. You will learn them by heart in your lessons at the mosque.`,IMM);
 /* ruku */
 PR.title=`Ar-rukuʿ (bowing)`;PR.sub=`Subḥāna Rabbiya l-ʿAẓīm`;await toPose('ruku',800);
 hl([{p:[78,51],r:7,label:`Back straight and level`},{p:[71,66],r:5,label:`Hands on the knees`,ly:70}]);
 await say(`Saying "Allahu Akbar", bow until your back is straight and level, hands firmly on the knees, and say "Subhana Rabbiya l-'Azim" — Glory be to my Lord, the Most Great. (Muslim 772)`,IMM);
 picks((i,x)=>miniFig(['rukuHigh','ruku','rukuRound'][i],x,80,.6));PR.hl=[];
 await quiz(`Which picture shows a correct ruku'?`,[`A`,`B`,`C`],1,null,[`In A he has barely bent down.`,``,`In C the back is rounded and the head hangs down.`],IMM);
 PR.view='fig';
 PR.hl=[];await quiz(`In ruku', what do you say?`,[`Subhana Rabbiya l-'Azim`,`Subhana Rabbiya l-A'la`,`Rabbana wa laka l-hamd`],0,`Yes: "Subhana Rabbiya l-'Azim" — Glory be to my Lord, the Most Great. In sujud we will say "Subhana Rabbiya l-A'la".`,`In ruku' we glorify Allah, the Most Great: "Subhana Rabbiya l-'Azim".`,IMM);
 /* rising */
 PR.title=`Al-iʿtidal (rising)`;PR.sub=`Samiʿa Llāhu li-man ḥamidah`;PR.hl=[];await toPose('ruku',300);
 await say(`While rising from ruku', say "Sami'a Allahu liman hamidah" — Allah hears the one who praises Him.`,IMM);
 await toPose('itidal',1800);PR.sub=`Rabbanā wa laka l-ḥamd`;hl([{p:[70,40],r:9,label:`Stand up straight and still`}]);
 await say(`Once you are standing straight and still, say "Rabbana wa laka l-hamd" — Our Lord, all praise is Yours. (al-Bukhari 789)`,IMM);
 await quiz(`While rising from ruku', what do you say?`,[`Allahu Akbar`,`Sami'a Allahu liman hamidah`,`As-salamu 'alaykum`],1,null,`Listen to the words above the picture.`,IMM);
 await quiz(`And once you stand straight, what do you say?`,[`Rabbana wa laka l-hamd`,`Sami'a Allahu liman hamidah`,`Subhana Rabbiya l-A'la`],0,`Yes: "Rabbana wa laka l-hamd". "Sami'a Allahu liman hamidah" is said while rising, "Rabbana wa laka l-hamd" once standing.`,`"Sami'a Allahu liman hamidah" was said while rising. Standing, we praise our Lord.`,IMM);
 /* sujud */
 PR.title=`As-sujud (prostration)`;PR.sub=`Subḥāna Rabbiya l-Aʿlā`;PR.hl=[];PR.opt={hand:'flat'};await toPose('sujud',900);
 const parts=[{p:[93,87.5],r:6,label:`Forehead and nose`,lx:96,ly:60},{p:[80.5,87],r:4,label:`Both hands`,lx:104,ly:72},{p:[68,86],r:4.5,label:`Both knees`,lx:56,ly:62},{p:[55,87],r:4.5,label:`Toes of both feet`,lx:4,ly:72}];
 for(let i=0;i<parts.length;i++){hl(parts.slice(0,i+1));sfx('blip');await sleep(650)}
 await quiz(`On how many body parts do we prostrate?`,[`5`,`7`,`9`],1,`Seven: the forehead (with the nose), both hands, both knees and the toes of both feet. (Bukhari 812) We say "Subhana Rabbiya l-A'la" — Glory be to my Lord, the Most High. (Muslim 772)`,`Count again: forehead with nose, two hands, two knees, two feet.`,IMM);
 PR.hl=[];await quiz(`In sujud, what do you say?`,[`Subhana Rabbiya l-A'la`,`Subhana Rabbiya l-'Azim`,`Rabbana wa laka l-hamd`],0,`Yes: "Subhana Rabbiya l-A'la" — Glory be to my Lord, the Most High. (Muslim 772)`,`In sujud, the lowest position, we glorify Allah, the Most High: "Subhana Rabbiya l-A'la".`,IMM);
 /* sitting */
 PR.title=`Sitting between the two prostrations`;PR.sub=`Rabbi ghfir lī`;PR.hl=[];PR.opt={};await toPose('jalsa',900);hl([{p:[66,74],r:8,label:`Sit calmly`}]);
 await quiz(`Between the two prostrations, we...`,[`sit up calmly and ask Allah's forgiveness: "Rabbi ghfir li".`,`jump straight into the second prostration.`],0,`Yes. (Abu Dawud 874) Calm in every position is essential: the Prophet ﷺ told a man who rushed his prayer, "Go back and pray, for you have not prayed." (Bukhari 757)`,`Rushing breaks the calm (tuma'nina) that the prayer needs.`,IMM);
 PR.title=`As-sujud (prostration)`;PR.sub=`Subḥāna Rabbiya l-Aʿlā`;PR.hl=[];PR.opt={hand:'flat'};await toPose('sujud',800);await sleep(500);
 /* tashahhud */
 PR.title=`At-tashahhud`;PR.sub=`At-taḥiyyātu lillāh`;PR.opt={finger:1};await toPose('tash',900);
 hl([{p:[87,76],r:5,label:`Right index finger pointing`,ly:62},{p:[78,80],r:4,label:`Hands on the thighs`,lx:8,ly:60}]);
 await say(`In the sitting at the end, put your hands on your thighs. Close the fingers of the right hand and point with the index finger. (Muslim 580)`,IMM);
 picks((i,x)=>kneeHand(x,54,i));PR.hl=[];
 await quiz(`Which picture shows the right hand in the tashahhud?`,[`A`,`B`,`C`],0,`Yes: the right hand closed, the index finger pointing. (Muslim 580)`,[``,`In B all the fingers are spread — close them and point only the index.`,`In C it's the thumb that is raised, not the index finger.`],IMM);
 PR.view='fig';
 PR.hl=[];await say(`The words of the tashahhud, "At-tahiyyatu lillah...", and the prayer upon the Prophet ﷺ — you will learn them by heart in your lessons at the mosque.`,IMM);
 /* taslim */
 PR.title=`At-taslim`;PR.sub=`As-salāmu ʿalaykum wa raḥmatu llāh`;PR.opt={turn:1};hl([{p:[69,44],r:8,label:`Turn the head to the right`}]);
 await quiz(`How do we end the prayer?`,[`Turn the head to the right saying "As-salamu 'alaykum wa rahmatullah".`,`Simply stand up and walk away.`,`Say "Allahu Akbar" one last time.`],0,`Yes — and many also turn to the left saying it again.`,`The prayer ends with the salam.`,IMM);
 PR.hl=[];PR.opt={turn:2};await sleep(1400);PR.opt={};
 PR.title='';PR.sub='';PR.view='fig';await toPose('stand',600);
 /* full practice */
 PR.title=`Practice: tahiyyat al-masjid`;PR.sub='';
 await say(`Last challenge: you have just come into the mosque. Before sitting down, pray the two rak'ahs of tahiyyat al-masjid with me — the greeting of the mosque. Choose each next position.`,IMM);
 const SEQ=[[`Takbirat al-ihram`,'takbir',{hand:'open'}],[`Standing: al-Fatiha and a surah`,'qiyam',{}],[`Ruku'`,'ruku',{}],[`Rising: "Sami'a Allahu liman hamidah"`,'itidal',{}],[`Sujud`,'sujud',{hand:'flat'}],[`Sitting: "Rabbi ghfir li"`,'jalsa',{}],[`Second sujud`,'sujud',{hand:'flat'}]];
 const names=SEQ.map(s=>s[0]);
 for(let i=0;i<SEQ.length;i++){const wrong=shuffle(names.filter(n=>n!==names[i]&&n!==`Second sujud`)).slice(0,2);const opts=shuffle([names[i],...wrong]);
  await quiz(fmt(`First rak'ah — step {a}: what comes next?`,{a:i+1}),opts,opts.indexOf(names[i]),null,`Not yet — think about the order of the movements.`,IMM);
  PR.opt=SEQ[i][2];PR.sub=SEQ[i][0];await toPose(SEQ[i][1],700)}
 await toast(tr(`The second rak'ah is the same...`),1400);
 for(const s of SEQ.slice(1)){PR.opt=s[2];PR.sub=s[0];await toPose(s[1],520);await sleep(160)}
 await quiz(`After the second sujud of the second rak'ah, what comes next?`,[`The tashahhud, sitting`,`A third rak'ah`,`Leave the mat`],0,null,`Tahiyyat al-masjid has two rak'ahs — so now we sit for the tashahhud.`,IMM);
 PR.opt={finger:1};PR.sub=`At-taḥiyyātu lillāh`;await toPose('tash',700);
 await quiz(`And to finish?`,[`The salam`,`Another sujud`,`The takbir`],0,null,`We end with the salam.`,IMM);
 PR.opt={turn:1};PR.sub=`As-salāmu ʿalaykum wa raḥmatu llāh`;await sleep(1000);PR.opt={turn:2};await sleep(1000);PR.opt={};
 await fadeOut();setCut(null);PR.title='';await fadeIn()}

/* Arabic captions for the transliterated words (and identity in French) */
{const D={'Allāhu Akbar':'اللهُ أكبر','Subḥāna Rabbiya l-ʿAẓīm':'سبحان ربيَ العظيم','Samiʿa Llāhu li-man ḥamidah':'سمع اللهُ لمن حمده','Rabbanā wa laka l-ḥamd':'ربنا ولك الحمد','Subḥāna Rabbiya l-Aʿlā':'سبحان ربيَ الأعلى','Rabbi ghfir lī':'ربِّ اغفر لي','At-taḥiyyātu lillāh':'التحيات لله','As-salāmu ʿalaykum wa raḥmatu llāh':'السلام عليكم ورحمة الله'};for(const v of FATIHA.concat(TASH))D[v[1]]=v[0];for(const k in D){I18N.ar[k]=D[k];I18N.fr[k]=k}}
