/* src/story/chapter3-siyam.js
   Chapter 3: Siyam (Ramadan).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CHAPTER 3 ---------- */
async function suhoor(){const f=G.f;await setClock(GPT().fajr-40);
 await story([`Before dawn... the house is dark and quiet.`,`Mom gently shakes Hamza awake.`]);
 await say(`Suhoor time, habibi! Come eat.`,`Mom`);
 await quiz(`Hamza is soooo sleepy. What does he do?`,[`Skip suhoor and go back to sleep.`,`Eat something — even a few dates and some water.`],1,null,`The Prophet ﷺ said: "Take suhoor, for in suhoor there is blessing." (Bukhari 1923) Even a sip of water counts!`,`Mom`);
 await quiz(`Until when can you eat and drink?`,[`Until sunrise.`,`Until Fajr — the true dawn.`,`Until noon.`],1,`"...until the white thread of dawn becomes distinct from the black thread." (2:187)`,`The fast starts at dawn — the Fajr adhan — not at sunrise.`,`Mom`);
 await say(`And make your intention: you're fasting for Allah. Now pray Fajr with your father.`,`Mom`);
 f.suhoor=1;await story([`The day goes on. By the afternoon the sun is burning...`]);await setClock(GPT().asr+30);
 await say(`Be careful with your tongue today, and with your thirst. Maybe go and see how Anas is doing — and Karim was looking for you.`,`Mom`)}
TILE_TALK.U=async()=>{const f=G.f;if(G.map==='fields'){G.bag.water=2;await say(`An old well. A bucket hangs on its rope. Hamza fills his bottle.`);return}
 if(G.ch===3&&f.suhoor&&!has('ikhlas')){await say(`The sun burns. Hamza's throat is dry. Cool water glimmers at the bottom of the well... and nobody is around.`);
  await quiz(`What does Hamza do?`,[`Take a tiny sip — nobody will know.`,`Allah sees me. I'll wait for Maghrib.`],1,null,`Hamza lifts the bucket... and stops. Al-Basir sees him. Fasting is a secret between a servant and his Lord.`);
  await say(`In a hadith qudsi, Allah says: "Every deed of the son of Adam is for him, except fasting: it is for Me, and I will reward it." (Bukhari 1904)`);
  await giveCard('ikhlas');return}
 G.bag.water=2;await say(`The village well. The water is cool and clear. Hamza fills his bottle.`)};
async function karimAnger(){
 emote('karim','anger',4000);anim('karim','shake',1200);await say(`Ugh, I'm STARVING. And you — your football team lost 5–0 yesterday. LOSERS! Ha!`,`Karim`);
 const a=await ask(`Hamza feels his face getting hot...`,[`Shout back: "At least I'm not a clown like you!"`,`Take a breath and say: "I am fasting."`]);
 let lv=G.lvl+1;
 if(a===0){emote('me','anger',2200);sfx('no');G.mistakes++;lv+=2;await say(`Karim shouts back louder. The anger inside Hamza grows even stronger!`)}
 else{sfx('ok');await say(`The Prophet ﷺ said: if someone insults you while you fast, say "I am fasting." (Bukhari 1904) But anger still bubbles up inside...`)}
 const r=await doBattle('ghadab',lv,true);
 if(r!=='win'){await say(`(Karim is still in the village. Try again when you're ready — use cards like Patience or Mercy.)`);return}
 await say(`"The strong one is not the one who wrestles others down, but the one who controls himself when angry." (Bukhari 6114)`);
 await giveCard('sabr');
 emote('karim','sweat',2000);await say(`...Sorry, Hamza. Hunger made me mean. Do you forgive me?`,`Karim`);
 await quiz(`What do you answer?`,[`"No way. I'll remember this forever."`,`"Of course. I forgive you, brother."`],1,null,`"Whoever pardons and makes peace, his reward is with Allah." (42:40) Holding grudges only hurts your own heart.`,`Karim`);
 await giveCard('afw')}
async function iftar(){const f=G.f;await setClock(GPT().maghrib);
 await story([`The family sits around the table. Dates, milk, harira, chebakia...`,`Then Uncle Bilal's voice rises over the village...`]);
 await adhanPhrases('maghrib',true);$('#adh').hidden=true;
 await quiz(`What do you break your fast with?`,[`A huge plate of fries first.`,`Dates — or water if there are no dates.`],1,`The Prophet ﷺ broke his fast with fresh dates, or dried dates, or a few sips of water. (Abu Dawud 2356)`,`Slowly! The Sunnah is to start simply.`,`Mom`);
 await say(`And the du'a: "Dhahaba-dh-dhama', wabtallati-l-'uruq, wa thabata-l-ajr in sha Allah" — the thirst is gone, the veins are moist, and the reward is confirmed, if Allah wills. (Abu Dawud 2357)`,`Dad`);
 await say(`In the last ten nights, seek Laylat al-Qadr. It is better than a thousand months. (97:3)`,`Grandpa`);
 f.iftar=1;await story([`Ramadan nights pass: tarawih at the mosque, Qur'an, family iftars, the last ten nights...`]);await setClock(GPT().isha+40);
 await say(`Son, before Eid there is something important to do. Come talk to me.`,`Dad`)}
async function eidPrayer(){const f=G.f;await setClock(GPT().rise+30);
 await say(`Eid Mubarak, Hamza! Taqabbal Allahu minna wa minkum — may Allah accept from us and from you.`,`Imam Yusuf`);
 await quiz(`Is there an adhan or iqama for the Eid prayer?`,[`Yes, both.`,`No, neither.`],1,null,`The Eid prayer has no adhan and no iqama. (Muslim 885)`,`Imam Yusuf`);
 await quiz(`How many rak'ahs is the Eid prayer?`,[`2`,`4`],0,null,`Just two rak'ahs.`,`Imam Yusuf`);
 await quiz(`The Eid sermon (khutbah) comes...`,[`before the prayer, like Friday.`,`after the prayer.`],1,null,`Unlike Jumu'ah, the Eid khutbah comes AFTER the prayer. (Bukhari 962)`,`Imam Yusuf`);
 await story([`Allahu akbar! Extra takbirs ring out at the start of each rak'ah (scholars differ slightly on how many — seven and five in many schools).`,`After the prayer, everyone hugs. Children show off new clothes, sweets are shared, and no one is forgotten — thanks to zakat al-fitr.`]);
 {const [x,y]=mePix();puff(x+8,y-4,40,['#e8473c','#f2c12e','#2fb39a','#3f78d6','#e36bb0','#ffffff'],.07,.00025,1400,2)}emote('me','heart',2000);await sleep(900);await giveCard('shukr');
 await say(`You fasted the whole month for Allah. You have built another pillar.`,`Imam Yusuf`);await giveCard('sawm');f.eid=1;
 await story([`Years pass.`,`Hamza studies hard and becomes an engineer. He stays close to the mosque, and to his parents.`,`He is a grown man now. He has savings, his friend Yassine has a flock, and Ilyas has fields...`,`...it is time to learn the pillar of giving.`]);
 G.adult=true;G.ch=4;await go('home',6,6,'up');await chapter(4,'الزكاة','Zakat','The Purifying Charity');
 await say(`Hamza, my son. Come sit with me — we need to talk about your savings.`,`Dad`)}
