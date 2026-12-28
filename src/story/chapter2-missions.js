/* src/story/chapter2-missions.js
   Chapter 2 (Salat) in four missions — Ramadan only comes once all four are done:
   1. wudu and the prayer (Uncle Bilal, Imam Yusuf) .......................... code part 1
   2. Ammi Driss collapses (the day after): Hamza fetches Lalla Fatima, Mr. Joseph calls the
      doctor, the hospital... he dies; the next day after Dhuhr Hamza goes with Dad and Grandpa
      to the funeral prayer; the Imam checks his prayer; rows seen from behind ... code part 2
   3. the rain prayer (istisqa), after visiting Ilyas's thirsty fields
   4. the eclipse prayer (kusuf): announced on the TV news at home, the next morning ... part 3
   Also: the congregation at every prayer time (rows scene), the people of the souk and the
   hospital, rain and drought on the outdoor maps.
   (All files share one scope and load in the order of src/manifest.json.) */
const IMM2=`Imam Yusuf`,DOC=`Dr. Mansour`,NURSE=`Nurse Khadija`;

/* ---------- people ---------- */
function lyingDraw(L){return (x,y)=>{const c=charImg(L,'down',false,0);if(!c)return;g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+8,y+13,11,2.6,0,0,7);g.fill();
 g.save();g.translate(x+8,y+10);g.rotate(-Math.PI/2);g.drawImage(c,-c.width/4,-c.height/4,c.width/2,c.height/2);g.restore()}}
const drissLying=lyingDraw(LK.driss);
{const d=NPCDEFS.find(n=>n.id==='driss'),at0=d.at;
 d.at=()=>{const f=G.f;if(f.drissDied||f.drissHosp)return null;if(f.drissFell)return['village',15,13,'down'];return at0()};
 Object.defineProperty(d,'draw',{get:()=>G.f&&G.f.drissFell&&!G.f.drissHosp?drissLying:undefined,configurable:true});
 const t0=d.talk;d.talk=async()=>{if(G.f.drissFell)return say(`Ammi Driss doesn't answer. He is breathing, but very weakly. Quick — fetch Lalla Fatima and get help!`);return t0()};
 d.sit=()=>G.f.drissFell?0:'down'}
{const d=NPCDEFS.find(n=>n.id==='fatima');
 d.at=()=>{const f=G.f;if(f.drissHelp&&!f.drissHosp)return['village',14,13,'right'];if(f.drissICU&&!f.drissDied&&drissDay())return null;if(G.ch>=2||f.drissDied)return['driss',1,5,'down'];return null};
 d.sit=()=>G.f.drissHelp&&!G.f.drissHosp?'right':'down';
 d.bang=()=>(G.f.drissFell&&!G.f.drissHelp)||(G.f.janazaPrayed&&!has('janaza'));
 const t0=d.talk;d.talk=async()=>{if(G.f.drissFell&&!G.f.drissHelp)return drissHelp();if(G.f.drissFell&&!G.f.drissDied)return say(`Driss is in good hands, my son. Make du'a for him.`,`Lalla Fatima`);return t0()};fatimaTalk=d.talk}
{const d=NPCDEFS.find(n=>n.id==='joseph'),at0=d.at;d.at=()=>G.f.drissHelp&&!G.f.drissHosp?['village',14,14,'right']:at0()}
N('doctor',{look:{f:8},still:1,at:()=>G.f.docHere?['village',16,14,'left']:['hosp0',9,3,'down'],talk:async()=>say(pick([`Wash your hands, eat well and sleep early. "Your body has a right over you." (al-Bukhari 1975)`,`A smile and a kind word help patients heal too.`,`If you ever see someone fall ill, call for help at once — every minute counts.`]),DOC)});
N('nurse',{look:{f:23},still:1,at:()=>['hosp0',13,10,'down'],talk:async()=>say(pick([`Welcome to the hospital. The patients' rooms are upstairs: take the stairs at the end of the corridor.`,`Visiting the sick is a beautiful deed. Speak softly in the corridors, please.`,`Emergency is the first room on the left. We are open day and night.`]),NURSE)});
/* patients in their beds (head on the pillow): visiting the sick */
function patientDraw(hair){return (x,y)=>{g.fillStyle='#2b2135';g.beginPath();g.arc(x+8,y+7.5,4.3,0,7);g.fill();g.fillStyle='#d9a57e';g.beginPath();g.arc(x+8,y+7.5,3.6,0,7);g.fill();g.fillStyle=hair;g.beginPath();g.arc(x+8,y+6.4,3.7,Math.PI,0);g.fill();g.fillStyle='#2b2135';g.fillRect(x+6,y+8,1.4,.6);g.fillRect(x+8.8,y+8,1.4,.6)}}
const PATIENTS=[['patient1','hosp1',1,1,`Ammi Larbi`,'#9a9a9a'],['patient2','hosp1',17,1,`Si Hammou`,'#3a2a20'],['patient3','hosp1',7,10,`Lalla Hniya`,'#8a5a3a'],['patient4','hosp2',23,10,`Little Amine`,'#2b1d14']];
for(const [id,map,x,y,name,hair] of PATIENTS)N(id,{draw:patientDraw(hair),still:1,at:()=>[map,x,y,'down'],talk:()=>visitSick(id,name)});
async function visitSick(id,name){const key='sick'+id+G.day;
 if(G.f[key]){await say(RAW(fmt(`({n} is resting now.)`,{n:tr(name)})));return}
 await say(`As-salamu 'alaykum! La ba's, tahurun in sha' Allah — no harm, it is a purification, if Allah wills. (al-Bukhari 3616)`,`Hamza`);
 await say(pick([`Wa 'alaykum as-salam, my son! Your visit is the best medicine.`,`May Allah reward you for coming. The days are long in a hospital bed.`,`Will you make du'a for me? Allah answers the du'a for a brother who is absent.`]),name);
 G.f[key]=1;imanAdd(1,`visiting the sick`);await toast(`"Whoever visits a sick person is in the harvest of Paradise until he returns." (Muslim 2568)`,3200)}

/* ---------- the souk ---------- */
const SELLERS={veg:[`Si Abdelkader`,{f:11}],fruit:[`Si Mustapha`,{f:12}],bread:[`Lalla Rahma`,{f:21}],spice:[`Ba Lahcen`,{f:26}],meat:[`Hajj Mbarek`,{f:9}],poultry:[`Si Brik`,{f:5}],veg2:[`Lalla Zineb`,{f:20}]};
async function sellerTalk(who){const [name]=SELLERS[who],f=G.f,dry=f.drought&&!f.istisqa;
 if(who==='veg'){await say(dry?`Tomatoes are expensive this week — no rain, a poor harvest. May Allah send us rain!`:f.istisqa?`Since the rain, everything grows again. Look at these tomatoes! Alhamdulillah.`:`Fresh tomatoes, onions and peppers — straight from the fields of Nour!`,name);return}
 if(who==='fruit'){await say(pick([`Oranges from Berkane, sweet as honey! Taste one, no need to buy.`,`"Allah is good and accepts only what is good." (Muslim 1015) — so I sell only good fruit!`]),name);return}
 if(who==='bread'){await heal(`Hot msemen and harcha! Bismillah, take one, my son. (Nur restored.)`);return}
 if(who==='spice'&&!f.scaleQuiz){await say(`Cumin, saffron, ras el hanout... and look at my scale, Hamza: always fair.`,name);
  await quiz(`What does Allah say about those who cheat on the weight?`,[`"Woe to those who give less than they should: they take full measure from people, but give them less." (83:1–3)`,`It doesn't matter if it's only a little.`,`Everyone does it at the souk.`],0,null,[``,`Even a little cheating is cheating. Allah warns: "Woe to those who give less than they should." (83:1)`,`Even if everyone did it, it would still be wrong. A fair scale is part of faith.`],name);
  f.scaleQuiz=1;imanAdd(1,`learning honesty in trade`);return}
 if(who==='meat'&&!f.halalQuiz){await say(`Every animal here is slaughtered the halal way, my son.`,name);
  await quiz(`What is said when an animal is slaughtered?`,[`"Bismillah, Allahu akbar"`,`Nothing at all`,`The animal's name`],0,`Yes — with a sharp knife, quickly and gently: "Allah has prescribed excellence in everything... sharpen your blade and let the animal be at ease." (Muslim 1955)`,`We say "Bismillah, Allahu akbar" — Allah's name, because life belongs to Him.`,name);
  f.halalQuiz=1;return}
 await say(pick({spice:[`Cinnamon for the harira, cumin for the lentils!`],meat:[`Lamb for the tajine, beef for the kefta.`],poultry:[`Chickens and eggs — the eggs were laid this morning!`],veg2:[`Potatoes, carrots, zucchini... and fresh mint for the tea!`]}[who]||[`Welcome!`]),name)}
SOUK.stalls.forEach((s,i)=>{
 N('stall'+i,{still:1,at:()=>['souk',s.x,s.y,'down'],draw:(x,y)=>{const pic=(soukOpen()?SP.stallOpen:SP.stallShut)||{};const c=pic[s.kind];if(c)g.drawImage(c,x,y-16,32,32)},
  talk:async()=>soukOpen()?sellerTalk(s.who):say(`The stall is covered with a tarp. Souk al-Had is on Sunday — come back then!`)});
 N('seller_'+s.who,{look:SELLERS[s.who][1],still:1,at:()=>soukOpen()?['souk',s.x+2,s.y,'down']:null,talk:()=>sellerTalk(s.who)})});
const BUYERS=[[15,15],[20,12],[25,9],[11,12],[6,15],[23,14]],BUYER_F=[15,16,22,24,30,31];
BUYERS.forEach(([x,y],i)=>N('buyer'+i,{look:{f:BUYER_F[i]},wander:1,at:()=>soukOpen()?['souk',x,y,'down']:null,
 talk:async()=>say(pick([`It's souk day! Everything is fresh on Sundays.`,`I come every Sunday from the next village.`,`Don't forget to bargain — politely!`]),`Shopper`)}));

/* ---------- the TV at home ---------- */
N('tv',{still:1,at:()=>['home',6,2,'down'],draw:(x,y)=>{const c=G.f.tvOn?SP.tvOn:SP.tvOff;if(c)g.drawImage(c,x-2,y-2,20,18)},
 talk:async()=>G.f.istisqa&&!G.f.tvNews?tvNews():say(pick([`A cartoon about the stars and the planets.`,`The weather forecast: sunny all week.`,`A documentary about the bees. "And your Lord inspired the bee..." (16:68)`]))});

/* ---------- 1. after the prayer lessons ---------- */
async function salatDone(){G.f.salatDay=G.day;G.f.salatGm=G.gm;await codeReveal(0,3)}

/* ---------- 2. Ammi Driss ---------- */
async function drissCollapse(){G.f.drissFell=1;refreshNpcs(true);
 await say(`Hamza walks past the bench where Ammi Driss always sits...`);
 emote('me','!',1200);sfx('no');shake(250,1);
 await say(`Ammi Driss is lying on the ground! He is breathing, but he doesn't answer.`);
 await quiz(`What should Hamza do?`,[`Run and fetch Lalla Fatima, his wife, at their house in the quarter — and get help!`,`Wait to see if he wakes up.`,`Walk away — it's not his business.`],0,null,[``,`Every minute counts when someone is unwell. Get help right away!`,`"The believers are like one body: when one part hurts, the whole body feels it." (Muslim 2586) Help him!`]);
 await say(`Hamza runs as fast as he can towards the house of Ammi Driss, south, in the quarter!`)}
async function drissHelp(){
 await say(`Lalla Fatima! Lalla Fatima! Ammi Driss fell down by his bench — he doesn't answer!`,`Hamza`);
 emote('fatima','!',1200);await say(`Ya Rabbi! Driss! Take me to him, quickly, my son!`,`Lalla Fatima`);
 await fadeOut();G.f.drissHelp=1;loadMap('village',15,14,'up');refreshNpcs(true);await fadeIn();
 await say(`Lalla Fatima kneels beside her husband and holds his hand. "Driss... Driss, can you hear me?"`);
 emote('joseph','!',1200);await say(`I saw everything from my window! I'm calling the doctor right now.`,`Mr. Joseph`);
 await say(`(Mr. Joseph speaks quickly on his phone.) "Yes, by the fountain in Nour village. Please hurry!"`);
 await say(`"Whoever relieves a believer of a hardship, Allah will relieve him of a hardship on the Day of Resurrection." (Muslim 2699)`);
 await fadeOut();G.f.docHere=1;refreshNpcs(true);await fadeIn();
 await say(`The doctor arrives with a nurse and a stretcher. He kneels down, listens to Ammi Driss's heart, and frowns.`);
 await say(`His heart is very weak. We must take him to the hospital — now.`,DOC);
 await say(`Gently, they lift Ammi Driss onto the stretcher and carry him to the ambulance. Lalla Fatima goes with them.`);
 await fadeOut();G.f.drissHosp=1;G.f.docHere=0;G.f.drissInER=1;loadMap('hosp0',...hp(7,13),'down');refreshNpcs(true);await fadeIn();
 await say(`At the hospital, in the emergency room...`);
 await say(`We are doing everything we can. Now everything is in the hands of Allah. Go home, Hamza, and make du'a for him.`,DOC);
 await say(`Thank you, my son. You ran so fast. May Allah reward you.`,`Lalla Fatima`);
 imanAdd(2,`helping someone in need`);
 /* he stays about a week in intensive care (first floor of the hospital), where Hamza can visit him */
 await fadeOut();G.f.drissInER=0;G.f.drissICU=1;G.f.drissHospDay=G.day;loadMap('home',6,6,'up');refreshNpcs(true);await fadeIn();
 await say(`Hamza tells his parents everything. Mom holds him close.`);
 await say(`You did exactly what a believer should do, habibi. Tomorrow you can visit him at the hospital: the Prophet ﷺ said that whoever visits a sick person is in the garden of Paradise until he comes back. (Muslim 2568)`,`Mom`);
 saveGame()}
/* about a week later, in the evening at home */
async function drissDeath(){G.f.drissICU=0;refreshNpcs(true);
 await say(`That evening, the phone rings. Dad listens in silence, then slowly puts it down.`);
 await say(`Inna lillahi wa inna ilayhi raji'un. Ammi Driss passed away at the hospital, a little while ago.`,`Dad`);
 emote('me','sweat',1500);await say(`Hamza's eyes fill with tears. Only a few days ago, he was smiling at him from his hospital bed.`);
 await say(`Cry if you need to, habibi. When his son Ibrahim died, the Prophet ﷺ wept and said: "The eyes shed tears and the heart grieves, but we say only what pleases our Lord." (al-Bukhari 1303)`,`Mom`);
 await say(`The funeral prayer will be tomorrow, after Dhuhr, at the mosque. We will go together, the three of us: your father, you and me.`,`Grandpa`);
 G.f.drissDied=1;G.f.janazaDay=G.day+1;refreshNpcs(true);saveGame()}
/* Ammi Driss in intensive care during his week at the hospital (placed in world/hosp3.js), Lalla Fatima beside him by day */
async function drissVisit(){const f=G.f;
 if(f.drissVisited===G.day)return say(`Ammi Driss sleeps, very pale. A machine beeps softly beside him.`);
 const first=!f.drissVisited;f.drissVisited=G.day;
 await say(`Ammi Driss slowly opens his eyes and smiles when he sees Hamza.`);
 await say(`Hamza... my little hero. Lalla Fatima told me how fast you ran.`,`Ammi Driss`);
 if(first){await say(`Hamza puts his hand on the old man's hand and says the du'a the Prophet ﷺ said for the sick: "Allahumma Rabba n-nas, adhhibi l-ba's, ishfi anta sh-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama." (al-Bukhari 5743)`);imanAdd(2,`visiting the sick`)}
 else await say(`Hamza stays a little while beside him, and makes du'a for him again.`);
 await say(`Ameen... May Allah reward you, my son.`,`Ammi Driss`)}
const drissDay=()=>{const p=GPT();return G.gm>=p.sunrise&&G.gm<p.maghrib};
N('drissICU',{still:1,at:()=>null,talk:drissVisit});
N('fatimaICU',{look:LK.fatima,still:1,at:()=>null,talk:async()=>say(`Thank you for coming, my son. Seeing you makes him happy.`,`Lalla Fatima`)});
/* Ammi Driss in the emergency room, just for that scene */
N('drissER',{draw:patientDraw('#9a9a9a'),still:1,at:()=>G.f.drissInER?['hosp0',1,1,'down']:null,talk:async()=>say(`Ammi Driss sleeps, very pale. A machine beeps softly beside him.`)});
N('fatimaER',{look:LK.fatima,still:1,at:()=>G.f.drissInER?['hosp0',2,2,'left']:null,talk:async()=>say(`Thank you, my son. You ran so fast.`,`Lalla Fatima`)});
/* many people come for the funeral */
for(let i=0;i<20;i++)N('mourner'+i,{look:{f:[6,7,9,10,11,26,27,28,41,44,5,12,30,31,4,40,43,42,8,33][i]},still:1,sit:'up',
 at:()=>G.f.janazaCrowd?['mosque',1+(i%10)+(i%10>=5?2:0),3+Math.floor(i/10),'up']:null,talk:async()=>say(`(The people pray quietly for Ammi Driss.)`)});
async function janazaDay(){G.f.janazaGo=1;
 if(!['home','bedroom'].includes(G.map))await say(`Dad and Grandpa come to find Hamza.`);
 await say(`It's time, son. Let's go to the mosque for the funeral prayer of Ammi Driss.`,`Dad`);
 await say(`Hamza walks between his father and his grandfather. People are coming from every street of the village and the quarter.`);
 await fadeOut();G.f.janazaCrowd=1;loadMap('mosque',6,7,'up');refreshNpcs(true);await fadeIn();
 await say(`The mosque is full — even the courtyard. Everyone has come to pray for Ammi Driss.`);
 await say(`Hamza, my son. Before you stand in the rows, let me check that you pray well.`,IMM2);
 await quiz(`Before any prayer, you must...`,[`have wudu (be in a state of purity)`,`eat something`,`take off only your shoes`],0,null,`Without wudu there is no prayer: "Allah does not accept a prayer without purity." (Muslim 224)`,IMM2);
 await quiz(`In each rak'ah of a normal prayer, how many prostrations (sujud) are there?`,[`1`,`2`,`3`],1,null,`Two prostrations in every rak'ah, with a calm sitting between them.`,IMM2);
 await quiz(`While standing in prayer, where do your eyes look?`,[`At the place of sujud`,`At the people next to you`,`At the ceiling`],0,null,`We look down, at the place where we will prostrate — it helps us stay focused.`,IMM2);
 await say(`MashaAllah, you know your prayer. Now, the janaza prayer is different.`,IMM2);
 await quiz(`How many takbirs (Allahu akbar) are in the janaza prayer?`,[`2`,`4`,`5`],1,null,`Four. The Prophet ﷺ prayed four takbirs over an-Najashi. (Bukhari 1333)`,IMM2);
 await quiz(`Do we bow (ruku') and prostrate (sujud)?`,[`Yes, like a normal prayer.`,`No — we stay standing the whole time.`],1,null,`In janaza, everyone stays standing: no bowing, no prostration.`,IMM2);
 await quiz(`After the second takbir: blessings on the Prophet ﷺ. After the third we...`,[`make du'a for the deceased.`,`recite Surah al-Baqarah.`],0,`Then after the fourth takbir, a short du'a, and the salam.`,`The third takbir is for du'a for the one who passed away.`,IMM2);
 const st={place:'mosque',rows:3,pose:'stand',an:{},bier:1,gap:1.35,cap:`Salat al-janaza`};
 await fadeOut();setCut(rowsScene(st));await fadeIn();
 await say(`Straighten your rows and stand close together — shoulder to shoulder, foot to foot. (al-Bukhari 719, 725)`,IMM2);
 await stTo(st,'gap',1,1200);st.cap=`Straight rows, shoulder to shoulder`;await wt(1400);
 await playRows(st,[['takbir',1300,`1st takbir`],['stand',2000],['takbir',1300,`2nd takbir: blessings on the Prophet ﷺ`],['stand',2000],['takbir',1300,`3rd takbir: du'a for Ammi Driss`],['stand',2400],['takbir',1300,`4th takbir: du'a for all the Muslims`],['stand',1800],['salamR',1400,`As-salamu 'alaykum`]]);
 await say(`"O Allah, forgive him and have mercy on him, give him peace and pardon him..." (Muslim 963)`);
 await fadeOut();setCut(null);await fadeIn();
 await story([`After the prayer, the men carry Ammi Driss to the cemetery. Hamza walks with Dad and Grandpa behind the bier.`,`The Prophet ﷺ said: whoever attends the funeral prayer has a qirat of reward, and whoever follows until the burial has two — each like a great mountain. (al-Bukhari 1325)`]);
 G.f.janazaPrayed=1;G.f.janazaCrowd=0;refreshNpcs(true);imanAdd(3,`the funeral prayer`);
 await codeReveal(1,3);
 await say(`Now go and comfort Lalla Fatima, in the house of Ammi Driss in the quarter. Comforting the family matters too.`,IMM2)}

/* ---------- 3. the rain prayer ---------- */
{const d=NPCDEFS.find(n=>n.id==='ilyas'),t0=d.talk;
 d.talk=async()=>{const f=G.f;if(G.ch!==2||!has('janaza'))return t0();
  if(!f.drought){f.drought=1;
   await say(`(Ilyas stands in his field, looking at the empty sky.)`);
   await say(`Look, Hamza. The earth is cracked, the corn is yellow and thirsty. Not a drop of rain since autumn, and the wells are getting low...`,`Ilyas`);
   await quiz(`What can the believers do when the rain does not come?`,[`Ask Allah for rain with a special prayer: salat al-istisqa.`,`Ask the stars or a "rain charm".`,`Just complain.`],0,null,[``,`Rain comes only from Allah: "He is the One who sends down the rain after they had despaired." (42:28) Stars and charms bring nothing.`,`Complaining changes nothing — turning to Allah does.`],`Ilyas`);
   await say(`You're right. Go and tell Imam Yusuf — the whole village should pray together.`,`Ilyas`);return}
  if(!f.istisqa){await say(`Still no rain... Did you speak to Imam Yusuf?`,`Ilyas`);return}
  if(!f.rainThanks){await say(`Hamza! Look at my field — green again! The rain came, alhamdulillah!`,`Ilyas`);
   await quiz(`What should we say after the rain?`,[`"We were given rain by the grace of Allah and His mercy."`,`"We were given rain thanks to such-and-such star."`],0,`Yes: whoever says that is a believer in Allah; whoever thanks the stars has missed the truth. (al-Bukhari 846)`,`Rain comes from Allah alone, not from the stars: "We were given rain by the grace of Allah and His mercy." (al-Bukhari 846)`,`Ilyas`);
   f.rainThanks=1;imanAdd(1,`thanking Allah for the rain`);return}
  return t0()};
 d.bang=(b=>()=>(b&&b())||(G.ch===2&&has('janaza')&&!G.f.drought)||(G.ch===2&&G.f.istisqa&&!G.f.rainThanks))(d.bang)}
async function imamIstisqa(){
 await say(`Ilyas's fields... yes. The whole region is thirsty. The Prophet ﷺ taught us a special prayer for this: salat al-istisqa, the prayer for rain.`,IMM2);
 await say(`We go out together to the musalla in the open air, in the morning, humbly, in simple clothes. We pray two rak'ahs, then I give a sermon full of istighfar — asking Allah's forgiveness.`,IMM2);
 await say(`Allah says: "Ask forgiveness of your Lord — He is ever Forgiving. He will send you abundant rain." (71:10–11)`,IMM2);
 await quiz(`Where is the rain prayer usually prayed?`,[`Outside, in the open musalla`,`At home, alone`,`On the roof`],0,null,`The Prophet ﷺ went out to the musalla to pray for rain. (al-Bukhari 1012)`,IMM2);
 G.f.istisqaDay=G.day+1;await say(`Tomorrow morning, after sunrise. Tell your family — everyone should come.`,IMM2)}
async function istisqaMorning(){G.f.istisqaGo=1;
 await say(`Hamza! Everyone is going out to the musalla for the rain prayer. Come with us!`,`Dad`);
 const st={place:'musalla',rows:3,pose:'stand',an:{},cap:`Salat al-istisqa`};
 await fadeOut();setCut(rowsScene(st));await fadeIn();
 await say(`The people walk out humbly, without fine clothes, young and old together, to the musalla of the quarter.`);
 await playRows(st,rakahSeq(2));st.cap=`The sermon: asking forgiveness`;
 await say(`"Ask forgiveness of your Lord — He is ever Forgiving. He will send you abundant rain, and give you wealth and children, gardens and rivers." (71:10–12)`,IMM2);
 await say(`Then Imam Yusuf turns his cloak inside out, as the Prophet ﷺ did — a sign of hope that Allah will turn our drought into rain. (al-Bukhari 1012)`);
 st.cloak=1;sfx('sel');await wt(900);
 await quiz(`How do the people raise their hands in this du'a?`,[`High, with the backs of the hands towards the sky`,`They don't raise them`,`They clap`],0,`Yes. In the rain prayer the Prophet ﷺ raised his hands with their backs towards the sky. (Muslim 896)`,`Look at the imam: hands raised high, the backs of the hands towards the sky. (Muslim 896)`,IMM2);
 st.imPose='dua2';await toRowsPose(st,'dua2',800);st.cap=`Allahumma aghithna`;
 await say(`"Allahumma aghithna, Allahumma aghithna, Allahumma aghithna" — O Allah, send us rain! (al-Bukhari 1013)`,IMM2);
 st.cloud=1;await wt(1500);await say(`Little by little, clouds gather over the hills...`);
 st.rain=1;sfx('heal');await wt(1800);await say(`By noon, the first drops fall — then a soft, steady, blessed rain. The children run outside, laughing.`);
 await fadeOut();setCut(null);await fadeIn();
 G.f.istisqa=1;G.f.rainDay=G.day;imanAdd(3,`the rain prayer`);
 await say(`Go and see Ilyas later: his fields will be glad!`,`Dad`)}

/* ---------- 4. the eclipse prayer ---------- */
function newsScene(st){return t=>{const k=Math.min(1,(clock-st.t0)/2500);
 g.fillStyle='#3a2e2a';g.fillRect(0,0,160,144);g.fillStyle='#1b1b22';g.fillRect(10,10,140,98);g.fillStyle='#0f2a4a';g.fillRect(14,14,132,90);
 g.fillStyle='#1f4f8a';g.fillRect(14,14,132,10);g.fillStyle='#fff';g.font='bold 5.5px sans-serif';g.fillText(tr('NEWS'),18,21);g.fillStyle='#ffd84a';g.fillText('● LIVE',120,21);
 /* the presenter at a desk */
 const c=charImg({f:13},'down',false,0);if(c)g.drawImage(c,26,40,c.width*1.3,c.height*1.3);g.fillStyle='#4a6a9a';g.fillRect(16,82,64,16);
 /* the graphic: the moon covering the sun */
 g.fillStyle='#0a1630';g.fillRect(84,30,58,50);g.fillStyle='#ffcf4a';g.beginPath();g.arc(113,55,16,0,7);g.fill();g.fillStyle='#0a1630';g.beginPath();g.arc(113+30-26*k,52,15,0,7);g.fill();
 /* the ticker */
 g.fillStyle='#d32f2f';g.fillRect(14,94,132,10);g.fillStyle='#fff';g.font='bold 5px sans-serif';const tk=tr(`Partial solar eclipse tomorrow morning — never look at the sun directly!`),w=g.measureText(tk).width;
 g.save();g.beginPath();g.rect(14,94,132,10);g.clip();g.fillText(tk,146-((t/18)%(w+132)),101);g.restore()}}
async function tvNews(){G.f.tvNews=1;G.f.tvOn=1;
 await say(`Hamza, come and see! The news is talking about the sky!`,`Dad`);
 const st={t0:clock};await fadeOut();setCut(newsScene(st));await fadeIn();
 await say(`"Good evening. Tomorrow morning, a partial eclipse of the sun will be visible all over Morocco, from about nine o'clock."`,`TV news`);
 await say(`"Scientists remind everyone: never look at the sun directly, even during an eclipse — use special eclipse glasses."`,`TV news`);
 await fadeOut();setCut(null);G.f.tvOn=0;await fadeIn();
 await say(`An eclipse! When the sun was eclipsed, the Prophet ﷺ hurried to the mosque and led a special prayer. Tomorrow we will see it, in sha' Allah.`,`Grandpa`);
 G.f.kusufDay=G.day+1}
function eclipseSky(st){return t=>{const k=Math.min(.82,(clock-st.t0)/7000);
 const top=[90-60*k,150-110*k,210-140*k],bot=[200-120*k,220-140*k,240-140*k];const gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,`rgb(${top.map(Math.round)})`);gr.addColorStop(1,`rgb(${bot.map(Math.round)})`);g.fillStyle=gr;g.fillRect(0,0,160,144);
 g.fillStyle='#2a2030';for(const [x,w,h] of [[0,30,30],[28,24,40],[50,34,26],[90,18,52],[106,30,34],[134,26,28]])g.fillRect(x,100-h,w,h);g.fillRect(96,38,6,14);g.fillRect(94,36,10,3);
 g.fillStyle='#3a3040';g.fillRect(0,100,160,44);
 /* through eclipse glasses */
 g.fillStyle='#111';g.beginPath();g.arc(80,48,30,0,7);g.fill();g.fillStyle='#2a1a08';g.beginPath();g.arc(80,48,27,0,7);g.fill();
 g.fillStyle='#ff9a2a';g.beginPath();g.arc(80,48,14,0,7);g.fill();g.fillStyle='#2a1a08';g.beginPath();g.arc(80+28-26*k/.82,44,13.6,0,7);g.fill();
 g.fillStyle='#fff';g.font='4.4px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(`(seen through eclipse glasses)`),80,86);g.direction='ltr';g.textAlign='left';
 if(k>.5){g.fillStyle=`rgba(255,255,255,${(k-.5)})`;for(const [x,y] of [[14,12],[40,22],[130,10],[150,30],[120,26]])g.fillRect(x,y,1,1)}}}
async function kusufEvent(){G.f.kusufGo=1;
 const st={t0:clock};await fadeOut();setCut(eclipseSky(st));await fadeIn();
 await say(`Around nine o'clock, the light becomes strange and pale. The birds fall silent...`);
 await say(`Through Grandpa's eclipse glasses, Hamza sees it: a dark disc slowly biting into the sun. (Never look at the sun with your bare eyes!)`);
 await say(`From the minaret, Uncle Bilal calls: "As-salatu jami'ah! As-salatu jami'ah!" — Come together for the prayer! (al-Bukhari 1045)`);
 await say(`It's because Ammi Driss died — even the sun is mourning him!`,`A villager`);
 await quiz(`What does Hamza answer, gently?`,[`"The sun and the moon are not eclipsed for anyone's death or life. They are two signs of Allah: when you see this, pray." (al-Bukhari 1043)`,`"Yes, the sun is sad for him."`,`"It's a bad omen for the village."`],0,null,[``,`The sun has no feelings for anyone's death: it obeys Allah. People said exactly this when the Prophet's son Ibrahim died, and he ﷺ corrected them. (al-Bukhari 1043)`,`There are no bad omens in Islam (al-Bukhari 5757). An eclipse is a sign of Allah's power — a reason to pray.`]);
 await say(`MashaAllah, Hamza. Come — to the mosque.`,`Grandpa`);
 await fadeOut();setCut(null);loadMap('mosque',6,6,'up');refreshNpcs(true);await fadeIn();
 await say(`The eclipse prayer, salat al-kusuf, is two rak'ahs — but each rak'ah has TWO standings with long recitation and TWO bowings, then the two prostrations as usual. (al-Bukhari 1046)`,IMM2);
 await quiz(`How many ruku' (bowings) are there in each rak'ah of the eclipse prayer?`,[`1`,`2`,`4`],1,null,`Two in each rak'ah: stand and recite, bow, stand up and recite again, bow again, then prostrate. (al-Bukhari 1046)`,IMM2);
 await quiz(`What else did the Prophet ﷺ tell us to do during an eclipse?`,[`Remember Allah, make du'a, pray and give charity`,`Stay inside and hide`,`Stare at the sun to watch it`],0,`"...So when you see that, call upon Allah, say Allahu akbar, pray and give charity." (al-Bukhari 1044)`,`He ﷺ told us to turn to Allah: dhikr, du'a, prayer and charity — and never to stare at the sun. (al-Bukhari 1044)`,IMM2);
 const st2={place:'mosque',rows:3,pose:'stand',an:{},dark:.9,cap:`Salat al-kusuf`};
 await fadeOut();setCut(rowsScene(st2));await fadeIn();
 const R=i=>[['stand',1600,RAW(fmt(`Rak'ah {i}: long recitation`,{i}))],['ruku',1400,RAW(fmt(`Rak'ah {i}: first ruku'`,{i}))],['stand',1600,RAW(fmt(`Rak'ah {i}: standing again, reciting`,{i}))],['ruku',1400,RAW(fmt(`Rak'ah {i}: second ruku'`,{i}))],['stand',700],['sujud',1000],['sit',700],['sujud',1000]];
 await playRows(st2,[['takbir',900,`Allahu akbar`],...R(1),...R(2),['sit',1300,`At-tashahhud`],['salamR',900],['salamL',900]]);
 st2.dark=0;st2.cap=`The sun shines again`;await wt(900);
 await say(`As they finish, the light comes back over the village. The sun is whole again. Subhan Allah!`);
 await fadeOut();setCut(null);await fadeIn();
 G.f.kusuf=1;imanAdd(3,`the eclipse prayer`);
 await codeReveal(2,3);await chapter2End()}
async function chapter2End(){
 await say(`Hamza, you have learned the prayer — and the prayers of the great moments of life: for the dead, for the rain, and when the sun is eclipsed. Your chapter of Salat is complete.`,IMM2);
 await story([`Months pass. Hamza prays his five prayers — sometimes late, sometimes with tears, always coming back.`,`Sha'ban ends. Everyone watches the western sky for the new crescent...`]);
 G.ch=3;await go('home',6,6,'up');await chapter(3,'الصيام','Siyam','The Fast of Ramadan');
 await say(`Hamza! Grandpa is on Lookout Hill. He wants you to help him look for the crescent!`,`Mom`)}

/* ---------- the Imam in chapter 2 ---------- */
async function imamCh2(){const f=G.f;
 if(!has('taharah')||!has('salat')||!has('khushu'))return null;
 if(f.drissFell&&!f.drissDied)return say(`Ammi Driss is in the hospital. Let us make du'a for him.`,IMM2);
 if(f.drissDied&&!f.janazaPrayed)return say(`The funeral prayer of Ammi Driss will be after Dhuhr. May Allah have mercy on him.`,IMM2);
 if(f.janazaPrayed&&!has('janaza'))return say(`Go and visit Lalla Fatima in their house. Comforting the family matters too.`,IMM2);
 if(has('janaza')&&!f.drought)return say(`Have you been to the fields lately, Hamza? Ilyas is worried about his corn.`,IMM2);
 if(f.drought&&!f.istisqaDay)return imamIstisqa();
 if(f.istisqaDay&&!f.istisqa)return say(`Tomorrow morning, after sunrise, at the musalla. Come with your family.`,IMM2);
 if(f.istisqa&&!f.kusuf)return say(f.tvNews?`Tomorrow morning, the eclipse. When it comes, we will pray together, in sha' Allah.`:`Alhamdulillah for the rain! Go home and rest a little — your family is waiting for you.`,IMM2);
 if(!f.drissFell)return say(`Go about your day, Hamza — and keep an eye on the old people of the village. Ammi Driss hasn't looked well lately.`,IMM2);
 return null}
{const _it=imamTalk;imamTalk=async function(){if(G.ch===2){const r=await imamCh2();if(r!==null)return r}return _it()};
 const d=NPCDEFS.find(n=>n.id==='imam'),prev=d.talk;d.talk=async()=>{if(mosqueTime()||(G.map==='quarter'&&G.ch===3))return prev();return imamTalk()};
 const b0=d.bang;d.bang=()=>(b0&&b0())||(G.ch===2&&G.f.drought&&!G.f.istisqaDay)||(()=>{const mt=mosqueTime();return !!(mt&&mt!=='jumua'&&has('salat')&&!G.f['c'+mt+gameNow().toDateString()])})()}

/* ---------- the congregation: a real prayer in the rows ---------- */
congregation=async function(k){const I=IMM2;
 if(!has('salat')){await say(`It's prayer time. Watch how we pray, Hamza — soon Uncle Bilal and I will teach you.`,I);return}
 const key='c'+k+gameNow().toDateString();if(G.f[key]){await say(`May Allah accept our prayer, Hamza.`,I);return}
 const a=await ask(`The iqama is about to be called. Join the row?`,[`Yes, join the prayer`,`Not now`]);if(a)return;
 const n={fajr:2,maghrib:3}[k]||4,st={place:'mosque',rows:3,pose:'stand',an:{},gap:1.3,cap:RAW(pName(k))};
 await fadeOut();setCut(rowsScene(st));await fadeIn();
 await say(`Straighten your rows and stand close together. (al-Bukhari 719)`,I);await stTo(st,'gap',1,900);
 await playRows(st,rakahSeq(n));
 await fadeOut();setCut(null);await fadeIn();
 G.f[key]=1;imanAdd(2,`praying in congregation`);await heal(`"Prayer in congregation is twenty-seven times better than praying alone." (Bukhari 645)`)};

/* ---------- when the missions start (the game clock decides) ---------- */
setInterval(()=>{if(!dailyFree()||G.ch!==2)return;const f=G.f,gm=G.gm,p=GPT();
 if(has('salat')&&f.salatDay==null){f.salatDay=G.day;f.salatGm=gm}
 /* Ammi Driss falls ill about an hour after Dhuhr, once the prayer lesson is done (the same day if it ended before then) */
 if(!f.drissFell&&f.salatDay!=null&&(G.day>f.salatDay||(f.salatGm!=null&&f.salatGm<p.dhuhr+60))&&G.map==='village'&&gm>=p.dhuhr+60&&gm<p.maghrib-30){run(drissCollapse);return}
 /* after about a week in the hospital, the phone call in the evening at home */
 if(f.drissICU&&!f.drissDied&&G.day>=f.drissHospDay+6&&['home','bedroom'].includes(G.map)&&gm>=p.maghrib&&gm<bedtime()-10){run(drissDeath);return}
 if(f.drissDied&&!f.janazaGo&&(G.day>f.janazaDay||(G.day===f.janazaDay&&gm>=p.dhuhr+15))){run(janazaDay);return}
 if(f.istisqaDay&&!f.istisqaGo&&(G.day>f.istisqaDay||(G.day===f.istisqaDay&&gm>=p.sunrise+40))){run(istisqaMorning);return}
 if(f.istisqa&&!f.tvNews&&G.day>f.rainDay&&G.map==='home'&&gm>=p.sunrise&&gm<bedtime()-30){run(tvNews);return}
 if(f.kusufDay&&!f.kusufGo&&(G.day>f.kusufDay||(G.day===f.kusufDay&&gm>=540))){run(kusufEvent);return}},800);

/* ---------- weather on the outdoor maps: drought in the fields, then the rain ---------- */
{const _fa=fxAfter;fxAfter=(cx,cy)=>{_fa(cx,cy);const m=MAPS[G.map];if(!m||!m.outdoor||!G.f)return;
 if(G.map==='fields'&&G.f.drought&&!G.f.istisqa){g.fillStyle='rgba(170,120,50,.42)';g.fillRect(4*16-cx,17*16-cy,16*16,7*16);g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=.5;
  for(let i=0;i<40;i++){const x=4*16+(i*23)%256-cx,y=17*16+(i*13)%112-cy;g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y+2);g.lineTo(x+3,y+5);g.stroke()}}
 if(G.f.rainDay===G.day&&G.gm>=GPT().dhuhr-60){g.fillStyle='rgba(60,70,90,.18)';g.fillRect(0,0,160,144);g.strokeStyle='rgba(200,225,255,.6)';g.lineWidth=.6;
  for(let i=0;i<60;i++){const x=(i*37+clock*.12)%170-5,y=(i*53+clock*.35)%150-6;g.beginPath();g.moveTo(x,y);g.lineTo(x-1.6,y+5);g.stroke()}}}}

/* ---------- chapter 2 objectives ---------- */
{const _o=objectives;objectives=function(){if(G.ch!==2)return _o();const f=G.f,o=[];
 if(!has('taharah'))o.push('Learn wudu with Uncle Bilal at the fountain inside the mosque.');
 else if(!has('salat'))o.push("Answer Imam Yusuf's questions about the five prayers.");
 else if(!has('khushu')&&!f.drissFell)o.push('Check on Anas at the back of the mosque.');
 else if(!f.drissFell)o.push('Mission 2: after Dhuhr, go about your day in the village (and keep an eye on Ammi Driss).');
 else if(!f.drissHelp)o.push('Run to the house of Ammi Driss in the quarter (south) and fetch Lalla Fatima!');
 else if(!f.drissDied)o.push('Ammi Driss is in the hospital (first floor, intensive care). Visit him and make du\'a for him.');
 else if(!f.janazaPrayed)o.push('Tomorrow after Dhuhr: the funeral prayer of Ammi Driss at the mosque (Dad and Grandpa will come for you).');
 else if(!has('janaza'))o.push('Comfort Lalla Fatima in the house of Ammi Driss.');
 else if(!f.drought)o.push('Mission 3: visit Ilyas in his cornfield on Fields Road (east).');
 else if(!f.istisqaDay)o.push('Tell Imam Yusuf about the drought.');
 else if(!f.istisqa)o.push('Tomorrow morning: the rain prayer at the musalla (your family will come for you).');
 else if(!f.tvNews)o.push('Mission 4: go home and spend some time with your family.');
 else if(!f.kusuf)o.push('Tomorrow at about 9:00: the eclipse. Pray with the village.');
 if(kid()&&schoolToday()&&G.f.lessonDay!==G.day)o.push('School: class from 10:00 to 11:00 (Ms. Salma, in the quarter).');
 if(G.gm!=null&&soukOpen())o.push('It is Sunday: the weekly souk is open, west of the quarter.');
 return o}}
