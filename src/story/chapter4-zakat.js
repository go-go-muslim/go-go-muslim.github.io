/* src/story/chapter4-zakat.js
   Chapter 4: Zakat.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CHAPTER 4 ---------- */
async function zMoney(){const f=G.f;
 await say(`Your savings have stayed above the nisab for a whole lunar year. Do you know what that means?`,`Dad`);
 await say(`The nisab is the minimum amount: the value of 85 grams of gold. Let's imagine that today it equals 50,000 dirhams — but gold prices change, so always check the real value.`,`Dad`);
 await quiz(`Hamza has 80,000 dirhams, kept for one full lunar year. Does he owe zakat?`,[`No — zakat is only for the very rich.`,`Yes — it's above the nisab and a full year has passed.`],1,null,`Zakat isn't only for millionaires: anyone above the nisab for a year owes it.`,`Dad`);
 await quiz(`How much? (Zakat on money is 2.5%.)`,[`8,000`,`2,000`,`800`],1,`80,000 × 2.5% = 2,000 dirhams. An easy trick: divide by 40.`,`2.5% means 2.5 out of 100, or 1 out of 40. Try 80,000 ÷ 40.`,`Dad`);
 await quiz(`And if he had only kept it for 6 months?`,[`Pay half now.`,`No zakat yet — wait until a full lunar year (hawl) passes.`],1,null,`Zakat on money needs a full lunar year: the hawl.`,`Dad`);
 await say(`"Take from their wealth a charity to purify them." (9:103) Zakat doesn't reduce wealth — it purifies it. Now visit Yassine and Ilyas on Fields Road. They have questions too.`,`Dad`);f.zmoney=1}
async function yassineTalk(){const f=G.f;if(kid()&&G.ch>=2&&!has('shajaa'))return wolfEvent();
 if(G.ch===4&&!f.zsheep){await say(`Hamza! My sheep graze freely on the hills all year. Help me — how much zakat do I owe?`,`Yassine`);
  await say(`The rule from the letter of Abu Bakr (Bukhari 1454): 40 to 120 sheep → 1 sheep. 121 to 200 → 2. 201 to 300 → 3. Then 1 more for every extra hundred.`,`Hamza`);
  await quiz(`"Last year I had 35 sheep."`,[`0 sheep`,`1 sheep`],0,null,`Below 40, there's no zakat on sheep.`,`Yassine`);
  await quiz(`"This year I have exactly 40."`,[`0 sheep`,`1 sheep`,`4 sheep`],1,`Right: 40 is the nisab — one sheep, that's the famous 1 in 40!`,`40 is exactly the nisab — so one sheep is due.`,`Yassine`);
  await quiz(`"What if I had 120?"`,[`1 sheep`,`3 sheep`],0,`Still one! It works by brackets, not percentages.`,`It's not a percentage for animals — it's brackets: 40 to 120 = 1.`,`Yassine`);
  await quiz(`"And 150?"`,[`1 sheep`,`2 sheep`,`4 sheep`],1,null,`150 is in the 121–200 bracket.`,`Yassine`);
  await quiz(`"And one day, 400 InshaAllah?"`,[`3 sheep`,`4 sheep`,`10 sheep`],1,`Above 300: one per hundred → 4.`,`Above 300 it's one per full hundred: 400 → 4.`,`Yassine`);
  await quiz(`"Which sheep do I give?"`,[`My best, prize ram.`,`A sick or very old one.`,`A healthy, average one.`],2,`Not the best of your wealth, and not a defective one — the fair middle. (Bukhari 1454, 1496)`,[`The Prophet ﷺ told Mu'adh: "Beware of taking the best of their wealth." (Bukhari 1496)`,`Old or defective animals are not accepted for zakat. (Bukhari 1454)`,``],`Yassine`);
  await say(`And my cousin has 30 cows: he gives a one-year-old calf. Camels start at 5: one sheep. Every animal has its own table!`,`Yassine`);emote('yassine','note',2000);f.zsheep=1;return}
 await say(pick(G.ch>=4?[`Alhamdulillah, the flock is growing. And so is my zakat!`,`My sheep know my voice. SubhanAllah.`]:[`I'm saving up to buy my first sheep! One day I'll have a whole flock.`,`Shepherding is honest work — every prophet was a shepherd at some point. (Bukhari 2262)`]),`Yassine`)}
async function ilyasTalk(){const f=G.f;if(kid()&&G.ch>=1&&!has('ihsan'))return scorpionEvent();
 if(G.ch===4&&!f.zcorn){await say(`Harvest day! Alhamdulillah. Some of my fields are watered by rain, others with my pump. Remind me of the rules?`,`Ilyas`);
  await quiz(`Crops watered by rain or rivers pay...`,[`10% — one tenth.`,`2.5%`,`Nothing.`],0,null,`For crops it's different from money: rain-fed crops pay one tenth.`,`Ilyas`);
  await quiz(`Crops irrigated with effort or cost (pumps, buckets) pay...`,[`5% — half a tenth.`,`10%`,`20%`],0,`"What is watered by the sky and springs: a tenth; what is irrigated: half a tenth." (Bukhari 1483)`,`Allah made it lighter when the farmer pays for irrigation: half a tenth.`,`Ilyas`);
  await quiz(`If all 2,000 kg were rain-fed, how much is due?`,[`50 kg`,`200 kg`,`500 kg`],1,null,`10% of 2,000 = 200.`,`Ilyas`);
  await quiz(`When is crop zakat paid?`,[`After one full year.`,`On the day of harvest.`],1,`"...and give its due on the day of its harvest." (6:141)`,`No hawl for crops: "give its due on the day of its harvest." (6:141)`,`Ilyas`);
  await say(`And there's a nisab for crops too: 5 awsuq — roughly 650 kg (scholars' estimates vary a little). Below that, no zakat.`,`Ilyas`);emote('ilyas','note',2000);f.zcorn=1;return}
 await say(pick([`The corn is growing tall this year, alhamdulillah.`,`Farming teaches you tawakkul: you plant, but Allah sends the rain.`]),`Ilyas`)}
async function zRecipients(){
 await say(`Who may receive zakat? Allah named eight groups (9:60): the poor, the needy, those who collect zakat, those whose hearts are being won over, freeing captives, people in debt, in the path of Allah, and the stranded traveller.`,`Imam Yusuf`);
 const Q=[[`A family that can't pay their rent?`,0,`They are poor — the very first group.`],[`Your own mother?`,1,`Supporting your parents is already your duty, so your zakat can't go to them, nor to your own children. Give to them freely, from love!`],[`A rich friend who wants a new car?`,1,`Zakat is the right of those in need, not the wealthy.`],[`A traveller stranded far from home?`,0,`"Ibn as-sabil" — the stranded traveller — is one of the eight.`],[`Someone crushed by a debt they can't repay?`,0,`Debtors are one of the eight groups.`]];
 for(const [q,ok,why] of Q)await quiz(fmt('Can Hamza give his zakat to... {q}',{q:tr(q)}),[`Yes`,`No`],ok,why,why,`Imam Yusuf`);
 await say(`Zakat isn't a favour you do — it's the right of the poor in your wealth.`,`Imam Yusuf`);await giveCard('zakat');
 await say(`Lalla Fatima lives alone now... perhaps your heart has something to give beyond zakat. And your father wants to speak to you.`,`Imam Yusuf`)}
