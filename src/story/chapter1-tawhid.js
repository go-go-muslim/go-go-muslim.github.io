/* src/story/chapter1-tawhid.js
   Chapter 1: Tawhid.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CHAPTER 1 ---------- */
async function scopeTalk(){const f=G.f;
 if(G.ch<=1&&!f.stars){if(!f.gpTold){await say(`A brass telescope. Grandpa should be around.`);return}
  await intoScope('star');
  await say(`Through the telescope, a bright star shines above the hills.`);
  const a=await ask(`Is this star the Lord of everything?`,[`Yes — it's so bright and high!`,`Let's watch it for a while...`]);
  if(a===0){sfx('no');G.mistakes++;await say(`Hamza stares and stares at the star... hours pass...`);await skyPlay('starset',5000);await say(`...it sinks behind the hills, and disappears.`);await say(`Ibrahim said the same when it set: "I do not love things that set." (6:76) Can a lord disappear and leave his creation alone?`,`Grandpa`);await toast('A mistake — and a lesson learned')}
  else{sfx('ok');await say(`Hamza waits patiently and watches...`);await skyPlay('starset',5000);await say(`Slowly, the star sinks behind the hills and disappears.`);await say(`Good, you didn't rush. Something that sets isn't in control — it is being moved.`,`Grandpa`)}
  await skyPlay('moon',4200);
  await say(`Now the moon rises, round and bright.`);
  await quiz(`And the moon? Is it the Lord?`,[`The moon must be the Lord — it's bigger!`,`The moon also changes and sets.`],1,`Its shape changes every night, and by morning it fades.`,`Look again: it's a crescent one week, full the next, and by morning it fades. Ibrahim said: "If my Lord does not guide me, I'll be among the lost." (6:77)`,`Grandpa`);
  await skyPlay('moonset',3800);await skyPlay('sunrise',4600);
  await say(`And here is the sun — the biggest of all. Tonight it too will set. So Ibrahim said: "I have turned my face to the One who created the heavens and the earth." (6:79)`,`Grandpa`);
  await outOfScope();
  await quiz(`So, Hamza, what have you understood?`,[`The stars, moon and sun are created — Someone made them and runs them.`,`The sun is the strongest, so it must be the Lord.`,`Nobody made them; they just exist.`],0,`Exactly. Everything that changes, rises and sets needs a Creator who never changes.`,[``,`The sun sets every evening, doesn't it?`,`Hmm... can something that changes all the time come from nowhere? Think of the stars again.`],`Grandpa`);
  await giveName('khaliq');await giveCard('tafakkur');
  await say(`There's a boy at your school, Karim, who has been asking big questions. Maybe you can help him. And keep your eyes open: Allah's Names can be discovered all around the village. Look for little sparkles!`,`Grandpa`);
  f.stars=1;await codeReveal(0);return}
 if(G.ch===3&&!f.hilal){await intoScope('hilal');await say(`Hamza searches the western sky after sunset...`);emote('grandpa','!',1200);await say(`There! A thin silver crescent, low above the hills!`);
  await quiz(`Why do we look for the crescent?`,[`Islamic months follow the moon. Ramadan begins with the new crescent.`,`Just for fun.`],0,`The Prophet ﷺ said: "Fast when you see it, and break the fast when you see it." (Bukhari 1909)`,`It's beautiful — but there's a real reason. Islamic months follow the moon!`,`Grandpa`);
  await outOfScope();emote('grandpa','heart',2000);await say(`Ramadan Mubarak, my boy! This is your first Ramadan as an adult. Tonight, wake up for suhoor with your mother!`,`Grandpa`);f.hilal=1;return}
 await intoScope('free');await say(`A thousand stars glitter. A shooting star crosses the sky! "Indeed, in the creation of the heavens and the earth... are signs for people of understanding." (3:190)`);await outOfScope()}
async function karimTalk(){const f=G.f;
 if(G.ch===1&&!f.creator){if(!f.stars){await say(`Hey Hamza. I'm thinking about something big... Come back later.`,`Karim`);return}
  emote('karim','?',2500);await say(`Hamza! My cousin says the universe made itself. From nothing. BANG — done! Prove him wrong if you can!`,`Karim`);
  await quiz(`How do you answer Karim?`,[`"That's stupid. Stop talking nonsense!"`,`"If you found a phone on the beach, would you think the waves built it?"`,`"Hmm... maybe he's right."`],1,null,[`Karim crosses his arms. Harsh words close hearts. Allah says: "Invite to the way of your Lord with wisdom and good advice." (16:125) Try again, gently.`,``,`Hamza remembers the stars tonight... no. Something that changes can't make itself. Think again.`],`Karim`);
  emote('karim','!',1500);await say(`Ha! Of course not. Someone designed it — the screen, the battery... And the universe is way more complex than a phone.`,`Karim`);
  await say(`OK, but then... who made the Creator?`,`Karim`);
  await quiz(`What do you answer?`,[`"Nobody knows. Don't ask that!"`,`"Another, bigger creator."`,`"The Creator has no beginning. He is the First — if He needed a maker, nothing would ever exist."`],2,`Allah asks in the Qur'an: "Were they created from nothing? Or were they the creators of themselves?" (52:35) And He is "the First and the Last." (57:3)`,[`Questions aren't bad! The Prophet ﷺ taught us to answer doubts with knowledge. Think it through.`,`Then who made that one? If every creator needed a creator, the chain would never start — and nothing would exist!`,``]);
  emote('karim','star',2000);await say(`Huh. Nothing comes from nothing... You know what, I'll think about it. Thanks, Hamza!`,`Karim`);
  await giveCard('yaqin');f.creator=1;await say(`(It's getting late. Time to go home and sleep.)`);return}
 if(G.ch===3&&G.f.suhoor&&!has('sabr'))return karimAnger();
 if(G.ch>=4){await say(pick([`Hamza! I teach physics now. Every equation I write makes me say SubhanAllah.`,`Remember our talk about the phone on the beach? I think about it every time I look at the stars.`]),`Karim`);return}
 await say(pick([`I asked my teacher about the Big Bang. She said the universe had a beginning — and everything that begins has a cause!`,`I've started praying with my dad. Don't tell anyone, but I like it.`]),`Karim`)}
async function catTalk(){if(G.ch===1&&G.f.stars&&!knows('rahim')){
  emote('cat','heart',2400);anim('cat','wag',2400);await say(`A mother cat with her kitten. Look — she lifts her paw carefully so she won't step on her little one.`);
  await quiz(`Where does this gentle mercy come from?`,[`She learned it at cat school.`,`Allah placed a small part of His mercy in creation.`],1,`The Prophet ﷺ said Allah made mercy in one hundred parts. He kept ninety-nine and sent down one; by it creatures show mercy to each other, so a mother animal lifts her hoof from her baby. (Bukhari 6000, Muslim 2752)`,`Cute idea... but there is no cat school! Think bigger.`);
  await giveName('rahim');return}
 await say(pick([`Meow!`,`The cat purrs and rolls in the sun.`,`The kitten tries to catch its mother's tail.`]))}
async function antsTalk(){if(!G.f.stars){await say(`A little anthill. A line of tiny ants marches past, carrying crumbs.`);return}
 await say(`Hamza kneels down and looks closely...`);await fadeOut();setCut(antScene('day'));await fadeIn();
 await say(`A line of tiny ants carries crumbs of bread, one by one, all the way to their nest.`);
 setCut(antScene('dark'));await sleep(2600);
 await say(`Now they walk into the shadow of the stone. In the dark, you can barely see them at all.`);
 await quiz(`Who sees every single ant, even in the dark?`,[`Nobody — they're too small.`,`Allah, Al-Basir: He sees everything.`],1,null,`We can't see them all... but our eyes are not the limit of everything. Think again.`);
 await fadeOut();setCut(null);await fadeIn();
 await giveName('basir')}
async function leafTalk(){if(!G.f.stars){await say(`Leaves rustle in the breeze.`);return}
 hideDlg();leafFall(11*16+3,15*16-8,20);await sleep(2600);await say(`A single leaf drifts down from the old tree and lands at your feet.`);
 await quiz(`Does Allah know about this one little leaf — and what's in your heart?`,[`Only what I say out loud.`,`Yes — everything, even hidden thoughts.`],1,`"With Him are the keys of the unseen... Not a leaf falls but He knows it." (6:59)`,`Allah knows "what the chests conceal" (40:19) — not only what we say.`);
 await giveName('alim')}
async function birdsTalk(){if(G.ch===1&&G.f.stars&&!knows('razzaq')){
  anim('birds','hop',1600);emote('birds','note',1600);await say(`Birds hop around the musalla, pecking at seeds. This morning they flew out with empty bellies...`);
  await say(`The Prophet ﷺ said: "If you relied on Allah as you should, He would provide for you as He provides for the birds: they go out hungry in the morning and return full in the evening." (Tirmidhi 2344)`);
  await quiz(`So what should Hamza do for his own future?`,[`Nothing — food will fall from the sky.`,`Work hard, like the birds fly out, and trust Allah for the result.`],1,null,`The birds don't stay in their nests — they go out! Effort, then trust.`);
  await giveName('razzaq');return}
 await say(`Tweet tweet! The birds flutter away and land again a bit further.`)}
async function bedTalk(){const f=G.f;if(G.map!=='bedroom')return say(`A neatly made bed.`);
 if(G.ch===1&&f.stars&&f.creator&&!f.dream){const a=await ask(`Go to sleep?`,[`Yes`,`Not yet`]);if(a)return;
  await story([`At dinner, Grandpa told the story of Prophet Ibrahim — peace be upon him — and the idols of his people.`,`Hamza falls asleep... and dreams.`]);await go('dream',7,9,'up');return}
 const i=await ask(`Your bed. What do you want to do?`,[`Sleep until tomorrow (saves the game)`,`Just rest a little`,`Nothing`]);
 if(i===2)return;if(i===1)return heal(`Hamza takes a short rest. Nur restored.`);
 await sleepNight()}
/* dreams in the night: other files wrap this (e.g. story/strongman-fajr.js) */
async function nightDream(){}
async function sleepNight(){
 await fadeOut();loadMap('bedroom',2,3,'down');P.bed=1;await fadeIn();
 if(has('salat'))await say(`Hamza makes wudu, prays Isha, and lies down on his right side.`);
 await say(`Before sleeping he whispers: "Bismika Allahumma amutu wa ahya" — In Your name, O Allah, I die and I live. (Bukhari 6324)`);
 await fadeOut();setCut(t=>{g.fillStyle='#0c1236';g.fillRect(0,0,160,144);g.fillStyle='#f3e9b0';g.beginPath();g.arc(118,34,11,0,7);g.fill();g.fillStyle='#0c1236';g.beginPath();g.arc(123,30,10,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.8)';for(const [x,y] of [[20,20],[44,40],[70,16],[90,52],[30,70],[140,70],[60,90],[120,96]])g.fillRect(x,y,1,1);
  g.fillStyle='#fff';g.font='bold 9px sans-serif';const z=Math.floor(t/500)%3;g.fillText('z'.repeat(z+1),70+z*4,80-z*6)});await fadeIn();await sleep(1800);await nightDream();
 {const ilm=G.f.ilmDay===G.day,qur=G.f.quranDay===G.day;if(!ilm&&!qur)imanAdd(-3,`no knowledge and no Qur'an today`);else if(qur&&(ilm||!kid()))imanAdd(1,`a day of knowledge and Qur'an`)}
 await fadeOut();setCut(null);G.day=(G.day||1)+1;wakeClock();G.dir='down';G.nur=maxNur();await fadeIn();emote('me','zzz',1400);await sleep(900);emote('me','!',700);sfx('heal');
 await say(`Morning! "Alhamdu lillahi lladhi ahyana ba'da ma amatana wa ilayhi n-nushur" — Praise be to Allah who gave us life after taking it, and to Him is the return. (Bukhari 6324)`);
 getUp(4,4,'down');
 const ok=saveGame();await toast(RAW(fmt(tr('Day {d} — game saved'),{d:G.day})+(ok?'':' ('+tr('could not save in this browser')+')')),2400);
 if((G.iman??50)<25)await say(`(Hamza's heart feels heavy and far away today. Grandpa always says: "Faith rises with obedience and falls with sin." A little Qur'an from the mushaf on the desk, a lesson at school, a prayer at the mosque... and the heart comes back to life.)`);
 if(kid()&&G.ch<=3)await toast(RAW(fmt(tr('School today: {s}'),{s:tr(SUBJ_N[todaySubject()])})),2200)}
MAPS.dream.onEnter=async()=>{if(G.f.dreamIntro)return;G.f.dreamIntro=1;await say(`An ancient town, long, long ago. Incense smoke rises. People bow before statues of stone...`)};
async function townTalk(n){const f=G.f;
 if(!f.dreamRefused){await say(`Boy! Bow to our gods. They bring the rain and the harvest!`,`Townsman`);
  await quiz(`Will you bow to the statues?`,[`Bow — everyone else does.`,`No. I worship only the One who created me.`],1,null,`Hamza starts to bend... but his heart feels heavy. These were carved by human hands. Ibrahim asked: "Do you worship what you carve, while Allah created you and what you make?" (37:95–96)`);
  await say(`Hmph! Stay here alone, then. We're all going to the festival outside town.`,`Townsman`);
  emote('townA','anger',2000);emote('townB','anger',2000);await sleep(300);f.dreamRefused=1;await fadeOut();f.dreamLeft=1;refreshNpcs(true);await fadeIn();await say(`The town is empty now. Only the statues remain...`);return}
 await say(`Go away, boy.`,`Townsman`)}
async function idolTalk(i){const f=G.f;
 if(f['idol'+i]){await say(`Broken pieces of stone. It couldn't even protect itself.`);return}
 if(!f.dreamLeft){await say(`A statue of stone. Hamza whispers: "Can you hear me?"... Silence. It cannot hear. It cannot see. It can't even chase away a fly.`);return}
 const a=await ask(`Topple the statue?`,[`Push it over`,`Leave it`]);if(a)return;
 hideDlg();anim('idol'+i,'fall',520);await sleep(520);sfx('crash');shake(380,2);{const [x,y]=npcPix('idol'+i);puff(x+8,y+12,16,['#9a948a','#c8bfa8','#6e6a62','#e8dcc0'],.05,.0003,750,2)}f['idol'+i]=1;await sleep(300);await say(`CRASH! The statue falls and breaks. It couldn't even protect itself.`);
 if([0,1,2,3].every(k=>f['idol'+k]))await dreamClimax()}
async function dreamClimax(){const f=G.f;await sleep(400);await fadeOut();f.dreamBack=1;refreshNpcs(true);await fadeIn();
 emote('townA','anger',5000);emote('townB','!',2000);anim('townA','shake',1500);await say(`WHO DID THIS TO OUR GODS?!`,`Townsman`);
 await quiz(`What does Hamza answer?`,[`"Ask the biggest one... if they can speak!"`,`"I don't know, it wasn't me."`,`"Sorry, it was an accident."`],0,null,[``,`A lie won't do. Ibrahim wanted them to THINK about what their statues can't do.`,`It wasn't an accident — Hamza wants them to think.`]);
 await say(`You know very well they cannot speak!`,`Townswoman`);
 await say(`Then why do you worship things that can neither help you nor harm you at all? (21:66)`,`Hamza`);
 await say(`Then show us YOUR god! Is he made of gold? Is he the sun?`,`Townsman`);
 await quiz(`How does Hamza describe Allah?`,[`"He is the sun, the brightest thing."`,`"He is a giant golden statue in the sky."`,`"Nothing is like Him. Eyes can't reach Him, but He sees and hears everything."`],2,`"There is nothing like unto Him, and He is the All-Hearing, the All-Seeing." (42:11) "Say: He is Allah, the One." (112:1)`,[`The sun sets — remember the hill?`,`Another statue? Allah is not an image, and nothing resembles Him.`,``]);
 await giveName('ahad');
 await say(`(The Qur'an tells how Prophet Ibrahim faced his people this way — Surah al-Anbiya, 21:51–70.)`);
 await story([`The dream fades...`,`Morning light. Hamza wakes up with a calm, strong feeling in his heart.`]);
 f.dream=1;await fadeOut();loadMap('bedroom',2,3,'down');P.bed=1;hideDlg();G.day=(G.day||1)+1;wakeClock();await fadeIn();emote('me','!',900);await sleep(600);await say(`Good morning, habibi! You were smiling in your sleep.`,`Mom (from the kitchen)`);getUp(4,4,'down');await codeReveal(1)}
async function imamTalk(){const f=G.f;
 if(G.map==='quarter'&&G.ch===3)return eidPrayer();
 if(G.ch===1){if(!ch1Ready()){const left=CH1N.filter(n=>!knows(n)).length;await say(`Assalamu alaykum, Hamza! Your grandfather told me about you. Come back when you've watched the stars, understood your dream, and discovered the Names of Allah around the village.`,`Imam Yusuf`);if(f.stars)await say(fmt('({n}/7 Names found.)',{n:7-left}),`Imam Yusuf`);return}
  await say(`MashaAllah, Hamza! You reflected on creation, rejected false gods, and met some of Allah's beautiful Names.`,`Imam Yusuf`);
  await quiz(`What does "La ilaha illa Allah" mean?`,[`There is no god at all.`,`Nothing and no one deserves worship except Allah.`,`Allah is the greatest among many gods.`],1,null,[`That's only half! "La ilaha" rejects false gods, "illa Allah" affirms the One true God. Both halves matter.`,``,`No — there are no other gods to compare Him with. Only He deserves worship.`],`Imam Yusuf`);
  await say(`And "Muhammadun rasulullah": Muhammad ﷺ is His Messenger. From him we learn how to worship Allah the way He loves.`,`Imam Yusuf`);
  await say(`Say it with me: Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasulullah.`,`Imam Yusuf`);
  await say(`Hamza says the Shahada with all his heart.`);await giveCard('tawhid');
  await say(`The Prophet ﷺ said Islam is built on five: the Shahada, prayer, zakat, Hajj and fasting Ramadan. (Bukhari 8) You've laid the first stone.`,`Imam Yusuf`);
  await say(`Next is salat. From now on, when the real prayer time comes where YOU live, you will hear the adhan and the game will pause so you can go and pray. Choose your city in Settings (START menu).`,`Imam Yusuf`);
  await say(`Now go see Uncle Bilal by the wudu fountain, on the left.`,`Imam Yusuf`);
  G.ch=2;await chapter(2,'الصلاة','Salat','The Prayer');return}
 if(G.ch===2){if(!has('taharah')){await say(`Wudu first! Uncle Bilal is by the fountain.`,`Imam Yusuf`);return}
  if(!has('salat')){await say(`Let's see what you know about the five daily prayers.`,`Imam Yusuf`);
   await quiz(`How many obligatory prayers are there each day?`,[`3`,`5`,`7`],1,null,`It's five: Fajr, Dhuhr, Asr, Maghrib and Isha.`,`Imam Yusuf`);
   await quiz(`How many rak'ahs (units) is Fajr?`,[`2`,`3`,`4`],0,null,`Fajr is the shortest: 2 rak'ahs.`,`Imam Yusuf`);
   await quiz(`Which prayer has 3 rak'ahs?`,[`Asr`,`Maghrib`,`Isha`],1,null,`Maghrib, at sunset, is the only one with 3.`,`Imam Yusuf`);
   await quiz(`Dhuhr, Asr and Isha each have...`,[`2 rak'ahs`,`4 rak'ahs`,`5 rak'ahs`],1,null,`They each have 4 rak'ahs.`,`Imam Yusuf`);
   await say(`Now let's learn the prayer itself, movement by movement.`,`Imam Yusuf`);await trainPrayer();
   await say(`Excellent! Prayer is the first deed we will be asked about on the Day of Judgment.`,`Imam Yusuf`);await giveCard('salat');
   await say(`From now on, the adhan will sound at real prayer times. When it does — leave the game and go pray. It will wait for you!`,`Imam Yusuf`);await salatDone();return}
  if(!has('khushu')){await say(`Have you seen Anas? He's at the back, praying... very quickly.`,`Imam Yusuf`);return}
  if(f.drissDied&&!f.janazaPrayed)return janazaPrayer();
  if(f.janazaPrayed&&!has('janaza')){await say(`Go and visit Lalla Fatima in their house. Comforting the family matters too.`,`Imam Yusuf`);return}}
 if(G.ch===4&&f.zmoney&&f.zsheep&&f.zcorn&&!has('zakat'))return zRecipients();
 if(G.ch===4&&has('zakat')&&!has('sadaqa')){await say(`Lalla Fatima lives alone now. Perhaps your heart has something to give... And your father wants to speak to you.`,`Imam Yusuf`);return}
 await heal(pick([`Sit with us for some dhikr: SubhanAllah, Alhamdulillah, Allahu akbar... (Nur restored.)`,`"Verily, in the remembrance of Allah do hearts find rest." (13:28) (Nur restored.)`]))}
async function drissTalk(){if(!has('tabassum')){await say(`Ah, Hamza! Why the serious face? Smile, son! The Prophet ﷺ said your smile in your brother's face is a charity.`,`Ammi Driss`);
  const a=await ask(`Ammi Driss smiles at you.`,[`Smile back`,`I don't feel like smiling.`]);
  if(a===1){imanAdd(-1,`a cold heart`);await say(`Ha! Then smile for Allah's sake — the good feeling follows. Try it!`,`Ammi Driss`);}
  emote('me','note',1800);emote('driss','heart',2200);await say(`Hamza smiles. The old man laughs with joy.`);await giveCard('tabassum');return}
 await say(G.ch>=2?`My knees are weak now, but I never miss a prayer — I pray sitting down. Allah made the religion easy. "Pray standing; if you cannot, then sitting." (Bukhari 1117)`:pick([`When I was your age, I climbed that minaret to call the adhan!`,`Seventy years in this village... and every morning still feels like a gift.`]),`Ammi Driss`)}
