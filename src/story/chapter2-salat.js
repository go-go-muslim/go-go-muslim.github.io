/* src/story/chapter2-salat.js
   Chapter 2: Salat.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CHAPTER 2 ---------- */
async function bilalTalk(){if(G.ch===2&&!has('taharah')){
  await say(`Hamza! Before we stand before Allah, we prepare. Come, I'll show you everything that comes BEFORE the prayer.`,`Uncle Bilal`);
  await trainPurity();
  await say(`Perfect! The Prophet ﷺ said: "Purity is half of faith." (Muslim 223) Wudu is broken by things like going to the toilet, passing wind or deep sleep — then you renew it.`,`Uncle Bilal`);
  await giveCard('taharah');await say(`Now go to Imam Yusuf. He wants to talk about the prayers.`,`Uncle Bilal`);return}
 await say(pick([`I've called the adhan for thirty years. Every time, my heart shakes: Allahu akbar!`,`Bilal ibn Rabah — the first muezzin of Islam — had the most beautiful voice. I carry his name with pride.`,`The fountain water is cold in winter. Wudu then has double reward, they say — it's harder!`]),`Uncle Bilal`)}
async function anasTalk(){const f=G.f;
 if(G.ch===2&&has('salat')&&!has('khushu')){anim('anas','bob',2600);await say(`Watch this! Allahu-akbar-subhana-rabbiyal-adhim-sami'Allah... DONE! Four rak'ahs in forty seconds. New record!`,`Anas`);
  await quiz(`What do you say?`,[`"Wow! Teach me your speed trick!"`,`"Prayer isn't a race. Each position needs calm."`,`"Ha! You looked like a pecking chicken!"`],1,null,[`Imam Yusuf overhears: "A man once prayed quickly, and the Prophet ﷺ told him three times: 'Go back and pray, for you have not prayed' — then taught him to be calm in every position." (Bukhari 757)`,``,`Mocking won't help him — it may push him away from prayer. Correct him kindly.`],`Anas`);
  await say(`Oh... I just wanted to finish fast and go play. Will you show me how to pray slowly?`,`Anas`);
  await say(`Hamza and Anas pray side by side: bowing until still, rising until straight, prostrating until calm...`);
  emote('anas','heart',2200);await say(`Whoa. It felt... different. Peaceful.`,`Anas`);
  await say(`"Successful indeed are the believers — those who are humble in their prayers." (23:1–2)`,`Imam Yusuf`);
  await giveCard('khushu');await say(`Hamza... Ammi Driss, the old man on the bench, is very ill. Keep him in your du'a.`,`Imam Yusuf`);return}
 if(G.ch===3&&!f.forgot){if(!f.suhoor){await say(`Ramadan starts soon! I'm so excited!`,`Anas`);return}
  await say(`Anas is happily munching a piece of bread in the shade...`);
  await quiz(`What do you do?`,[`Laugh: "Your fast is ruined, haha!"`,`Say nothing — not my business.`,`Gently remind him: "Anas, you're fasting!"`],2,null,[`Ruined? Not at all — and no mocking! Remind him kindly.`,`Reminding a brother kindly is part of caring for him. Speak up — gently.`,``]);
  emote('anas','!',1600);anim('anas','hop',700);await say(`Oh no!! I completely forgot! Is my fast broken?`,`Anas`);
  await quiz(`What do you tell him?`,[`"Yes, it's broken. Make it up later."`,`"No! If you forgot, your fast is still valid. Just stop now."`],1,`The Prophet ﷺ said: "Whoever forgets while fasting and eats or drinks, let him complete his fast, for it is Allah who fed him and gave him drink." (Bukhari 1933)`,`Hmm, not if he forgot! Remember the hadith about forgetting...`);
  await say(`Alhamdulillah! Allah gave me a free snack!`,`Anas`);f.forgot=1;return}
 await say(pick([`I pray slowly now. Even my little brother copies me!`,`Did you know the word salat is linked to "connection"?`,`Race you to the first row!`]),`Anas`)}
MAPS.village.onEnter=async()=>{const f=G.f;
 if(G.ch===2&&has('khushu')&&!f.drissDied){await say(`Uncle Bilal walks toward Hamza, his eyes red...`);
  await say(`Hamza... Ammi Driss passed away last night. Inna lillahi wa inna ilayhi raji'un — to Allah we belong, and to Him we return.`,`Uncle Bilal`);
  await say(`The funeral prayer — salat al-janaza — will be held at the mosque. Attending it is a right of a Muslim upon his brother. Come.`,`Uncle Bilal`);f.drissDied=1;refreshNpcs(true)}};
async function janazaPrayer(){const f=G.f;
 await say(`The janaza prayer is different from the others. Let me make sure you are ready.`,`Imam Yusuf`);
 await quiz(`How many takbirs (Allahu akbar) are in the janaza prayer?`,[`2`,`4`,`5`],1,null,`Four. The Prophet ﷺ prayed four takbirs over an-Najashi. (Bukhari 1333)`,`Imam Yusuf`);
 await quiz(`Do we bow (ruku') and prostrate (sujud)?`,[`Yes, like a normal prayer.`,`No — we stay standing the whole time.`],1,null,`In janaza, everyone stays standing: no bowing, no prostration.`,`Imam Yusuf`);
 await quiz(`After the first takbir we recite...`,[`Al-Fatiha`,`The adhan`],0,null,`The adhan calls people to prayer; inside the prayer we recite al-Fatiha.`,`Imam Yusuf`);
 await quiz(`After the second takbir: blessings on the Prophet ﷺ. After the third we...`,[`make du'a for the deceased.`,`recite Surah al-Baqarah.`],0,`Then after the fourth takbir, a short du'a, and the salam.`,`The third takbir is for du'a for the one who passed away.`,`Imam Yusuf`);
 await story([`Rows form behind the Imam. Four takbirs... silence... "O Allah, forgive him, have mercy on him, give him peace and pardon him..."`,`Then the salam. Hamza follows the funeral to the cemetery.`,`The Prophet ﷺ said: whoever attends the prayer and follows until the burial earns a reward like two great mountains. (Bukhari 1325)`]);
 f.janazaPrayed=1;await say(`Now go to the house of Ammi Driss and comfort Lalla Fatima, his wife. The house is east of Adam's.`,`Imam Yusuf`)}
async function fatimaTalk(){const f=G.f;
 if(f.janazaPrayed&&!has('janaza')){await quiz(`Lalla Fatima sits quietly. What do you say?`,[`"Don't be sad, it's not a big deal."`,`"He's in a better place, stop crying."`,`"May Allah have mercy on him. We're here for you — call us for anything."`],2,null,[`Grief is real. Be gentle.`,`Tears aren't a lack of faith. The Prophet ﷺ wept for his son and said: "The eyes shed tears and the heart grieves, but we say only what pleases our Lord." (Bukhari 1303)`,``]);
  emote('fatima','heart',2200);await say(`Jazak Allahu khayran, my son. He always talked about the boy who smiled back at him.`,`Lalla Fatima`);
  if(!has('tabassum')){await say(`He used to say: "Smile! A smile is charity." Keep that from him.`,`Lalla Fatima`);await giveCard('tabassum')}
  await giveCard('janaza');
  await story([`Months pass. Hamza prays his five prayers — sometimes late, sometimes with tears, always coming back.`,`Sha'ban ends. Everyone watches the western sky for the new crescent...`]);
  G.ch=3;await go('home',6,6,'up');await chapter(3,'الصيام','Siyam','The Fast of Ramadan');
  await say(`Hamza! Grandpa is on Lookout Hill. He wants you to help him look for the crescent!`,`Mom`);return}
 if(G.ch===4&&!has('sadaqa')){await say(`Hamza, my son... you've grown so tall.`,`Lalla Fatima`);
  await quiz(`Hamza wants to help her with some money. How?`,[`In front of everyone: "Don't forget who helped you!"`,`Discreetly, with respect — and keep visiting her.`],1,`Lalla Fatima's eyes shine. "May Allah reward you, my son. Your visits mean more than the money."`,`"Do not cancel your charity with reminders or hurt." (2:264) Charity should lift people up, never humiliate them.`);
  await giveCard('sadaqa');return}
 await say(pick([`Come in, come in! I made msemen.`,`Driss loved this village. Thank you for remembering him in your du'a.`]),`Lalla Fatima`)}
