/* src/story/family.js
   Family scenes (Mom, Dad, Grandpa, bed and sleep).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- FAMILY ---------- */
async function momTalk(){const f=G.f;
 if(G.ch===0&&!G.f.introDone)return familyScene();
 if(G.ch===3&&f.hilal&&!f.suhoor)return suhoor();
 if(G.ch===3&&has('ikhlas')&&has('sabr')&&f.forgot&&!f.plate&&!has('jar')){{const p=GPT();if(!(G.gm>p.maghrib-60&&G.gm<p.maghrib-5))await setClock(p.maghrib-20)}await say(`Maghrib is close! Take this plate of harira and dates to Mr. Joseph next door.`,`Mom`);
  await quiz(`Mr. Joseph isn't Muslim. Should we still send him food?`,[`No — it's only for Muslims.`,`Yes! Neighbours have rights, whatever their faith.`],1,`Exactly. Abdullah ibn Amr once had a sheep slaughtered and asked: "Did you give some to our Jewish neighbour?" The Prophet ﷺ said Jibril kept advising him about the neighbour. (Abu Dawud 5152, Bukhari 6014)`,`Ya Hamza! The neighbour's right doesn't depend on his religion. The companions gave gifts to their Jewish and Christian neighbours. Think again.`,`Mom`);
  f.plate=1;await say(`Hamza takes the warm plate. Mr. Joseph lives in the house just to the right.`);return}
 if(G.ch===3&&has('jar')&&!f.iftar)return iftar();
 if(kid()&&!has('birr')){await say(`Hamza, the bags from the market are so heavy and my back hurts. Can you carry them in and put things away?`,`Mom`);
  await quiz(`What do you say?`,[`"Uff... I'm busy, later!"`,`"Of course, Mama! Right away."`],1,`Hamza carries the bags and puts everything away, even the onions. "May Allah bless you, my son."`,`Mom's face saddens. Allah says: "Do not say to them even 'uff', and do not repel them, but speak to them a noble word." (17:23)`,`Mom`);
  await giveCard('birr');return}
 if(G.ch===4&&has('zakat')&&!f.hajjGo){await say(`Your father wants to talk to you, son.`,`Mom`);return}
 if(G.bag.dates<3){G.bag.dates=3;await say(`Take some dates with you, habibi. (Dates refilled.)`,`Mom`)}
 await heal(pick([`Rest a little, habibi. (Nur restored.)`,`Have some mint tea. Bismillah! (Nur restored.)`,`May Allah protect you wherever you go. (Nur restored.)`]))}
async function dadTalk(){const f=G.f;
 if(G.ch===1&&f.stars&&f.creator&&!f.dream){await say(`Grandpa told us the story of Ibrahim and the idols at dinner. It's late — go to sleep, son. Your bed is on the right.`,`Dad`);return}
 if(G.ch===3&&f.iftar&&!f.fitr){await say(`Ramadan is almost over. Before Eid, every family pays zakat al-fitr: one sa' of food — about 2.5 kg of wheat, dates, rice... — for each person in the house, even the baby.`,`Dad`);
  await quiz(`There are five of us: Grandpa, Mom, me, you and Maryam. How many sa' do we give?`,[`1`,`3`,`5`],2,`Right — one for each person.`,`Count everyone, from Grandpa to little Maryam!`,`Dad`);
  await quiz(`And when must it be given?`,[`Before the Eid prayer`,`Any time in the next month`],0,`Yes. The Prophet ﷺ ordered it to be given before people go out to the prayer (Bukhari 1503), so that the poor can celebrate Eid too.`,`Too late! Its purpose is that nobody is hungry on Eid day.`,`Dad`);
  f.fitr=1;await say(`Tomorrow is Eid! Go to the musalla in the south-east of the village for the Eid prayer.`,`Dad`);return}
 if(G.ch===4&&!f.zmoney)return zMoney();
 if(G.ch===4&&has('zakat')&&!f.hajjGo)return hajjStart();
 if(G.ch>=4){await say(pick([`I'm proud of you, son. Visit your mother often.`,`Remember: wealth is a trust from Allah.`]),`Dad`);return}
 await say(pick([`Study well, son. Knowledge is light.`,`Have you looked at your Iman Album lately? Press START.`,`A believer is like a palm tree: useful in every season.`]),`Dad`)}
async function grandpaTalk(){const f=G.f;
 if(G.map==='hill'&&G.ch<=1&&!f.stars){if(!f.gpTold){await say(`Ah, Hamza! Come, sit with me. Look up... how many stars can you count?`,`Grandpa`);await say(`Long ago, a young man named Ibrahim — peace be upon him — looked at the sky just like you. Look through my telescope and tell me what you see.`,`Grandpa`);f.gpTold=1}else await say(`Go on, look through the telescope.`,`Grandpa`);return}
 if(G.map==='hill'&&G.ch===3&&!f.hilal){await say(`Hamza! Sha'ban is over. Help me look for the hilal — the new crescent. Use the telescope!`,`Grandpa`);return}
 if(G.ch===3&&!f.fidya){await say(`I'm not fasting this year, Hamza. My doctor forbade it.`,`Grandpa`);
  await say(`Allah made the religion easy. The sick and travellers make up the days later. Those who can never fast, like me now, feed a poor person for each day instead — that's fidya. (2:184)`,`Grandpa`);
  await quiz(`So, is little Maryam sinning when she eats at noon?`,[`Yes, everyone must fast.`,`No — fasting becomes obligatory at puberty. Children can practise.`],1,`Right. She practises half-days, and she's very proud of it!`,`She's only seven! Obligation starts at puberty — like you now.`,`Grandpa`);f.fidya=1;return}
 await say(pick([`When I was your age, we carried water from the well every morning.`,`Every star you see glorifies its Creator in its own way.`,`Never stop asking questions, Hamza. Seek the answers with knowledge.`]),`Grandpa`)}
async function maryamTalk(){if(G.ch===1&&!knows('sami')&&G.map==='village'){
  emote('maryam','...',2600);await say(`Shhh! I'm whispering a du'a so nobody can hear. I asked Allah for a bicycle!`,`Maryam`);
  await quiz(`What do you tell Maryam?`,[`"Whispering won't work — nobody can hear you!"`,`"Allah hears even your softest whisper."`],1,`Really?! Then I'll keep whispering! And maybe ask for a helmet too.`,`Maryam's face falls... Hamza remembers: Allah told Musa and Harun, "I am with you both; I hear and I see." (20:46). Try again.`,`Maryam`);
  emote('maryam','heart',2000);await giveName('sami');return}
 await say(pick(G.ch>=4?[`Brother! Don't forget to call Mom every day when you travel.`,`I'm studying medicine now. Seeking knowledge never ends!`]:G.ch===3?[`I fasted until Dhuhr today! Grandpa says that counts as practice!`]:[`Hamza, play with me later!`,`I saw a shooting star yesterday!`]),`Maryam`)}
