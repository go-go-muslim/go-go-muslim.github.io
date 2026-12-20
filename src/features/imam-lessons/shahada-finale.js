/* src/features/imam-lessons/shahada-finale.js
   End of chapter 1: the meaning of La ilaha illa Allah and its conditions.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   CHAPTER 1 FINALE — the meaning of La ilaha illa Allah, and its conditions
   ===================================================================== */
const SHURUT={t:`The conditions of La ilaha illa Allah`,
 s:[`Wahb ibn Munabbih was asked: "Isn't La ilaha illa Allah the key to Paradise?" He said: "Yes — but every key has teeth. Come with a key that has teeth, and the door opens." (al-Bukhari, Book of Funerals)`,
  `Its teeth are seven conditions. One: KNOWLEDGE ('ilm) — knowing what it means, not only saying it. "So know that there is no god but Allah." (47:19)`,
  `Two: CERTAINTY (yaqin) — no doubt in the heart. "The believers are those who believe in Allah and His Messenger, then never doubt." (49:15)`,
  `Three: ACCEPTANCE (qabul) — not refusing it out of pride, like those who "when told there is no god but Allah, were arrogant." (37:35)`,
  `Four: SUBMISSION (inqiyad) — acting on it. "Whoever submits his face to Allah while doing good has grasped the firmest handhold." (31:22)`,
  `Five: TRUTHFULNESS (sidq) — saying it truthfully from the heart (al-Bukhari 128). Six: SINCERITY (ikhlas) — for Allah alone, with no partner (al-Bukhari 99).`,
  `Seven: LOVE (mahabba) — loving Allah, His word and its people. "Those who believe are stronger in their love for Allah." (2:165)`],
 q:[[`Which condition means understanding what La ilaha illa Allah means — not just saying the words?`,[`Knowledge ('ilm)`,`Love (mahabba)`,`Acceptance (qabul)`],0,`Yes: "So know that there is no god but Allah." (47:19)`],
  [`Someone says it, but secretly doubts. Which condition is missing?`,[`Submission (inqiyad)`,`Certainty (yaqin)`,`Love (mahabba)`],1,`Right — the heart must be certain, without doubt. (49:15)`],
  [`Someone says it, but also begs a saint at the darih for his needs. Which condition is broken?`,[`Sincerity (ikhlas): worship for Allah alone`,`Knowledge of Arabic grammar`,`Truthfulness in business`],0,`Exactly. Du'a is worship, and worship is for Allah alone. That is what you saw at the darih.`]],
 end:[`Come back to the mosque between the prayers, Hamza. Every day I give a short lesson. Seeking knowledge is a path to Paradise. (Muslim 2699)`]};
async function imamShahada(){const IM=`Imam Yusuf`;const st={mode:'imam',title:`La ilaha illa Allah`,lines:0,gest:1,mt:clock};
 await fadeOut();setCut(lessonScene(st));await fadeIn();
 await say(`MashaAllah, Hamza! You reflected on the stars, you rejected false gods in your dream, you met Allah's beautiful Names — and you stood with your grandfather at the darih.`,IM);
 await say(`You were born a Muslim, al-hamdu lillah. You have said "La ilaha illa Allah" since you were very small. But tell me...`,IM);
 st.mode='note';st.mt=clock;st.lines=1;st.writing=1;st.w0=clock;
 await quiz(`What does "La ilaha illa Allah" truly mean?`,[`Allah exists, and He created everything.`,`There is no god at all.`,`No one is worshipped by right except Allah.`],2,null,
  [`That is true — but even the idol-worshippers of Makkah said Allah created the heavens and the earth (31:25), and still they worshipped others. Like the people you saw at the darih: they believe in Allah, yet they call on someone else.`,`That's only the first half! "La ilaha" rejects every false god, and "illa Allah" affirms the One true God. Both halves together.`,``],IM);
 st.mode='imam';st.mt=clock;st.gest=2;
 await say(`Yes! "Ilah" means the one who is worshipped. So La ilaha illa Allah means: no one deserves worship — no du'a, no sacrifice, no vow, no hope, no fear of the unseen — except Allah.`,IM);
 st.gest=1;await say(`It has two pillars. "La ilaha" is the NEGATION: you free your heart from everything worshipped besides Allah. "Illa Allah" is the AFFIRMATION: you give all worship to Him alone.`,IM);
 st.gest=2;await say(`"Whoever disbelieves in false gods and believes in Allah has grasped the firmest handhold, which never breaks." (2:256) And Ibrahim said: "I am free of what you worship — except the One who created me." (43:26-27)`,IM);
 st.gest=0;await say(`So, Hamza: you have always said it. But now, when you say La ilaha illa Allah, you know what you are saying — and you know why your grandfather spoke as he did at the darih.`,IM);
 await say(`(Hamza whispers it slowly, word by word, understanding each one: La ilaha... illa Allah.)`);
 await fadeOut();setCut(null);await fadeIn();await giveCard('tawhid');
 await lessonRun(SHURUT,{noteLine:`(Hamza writes the seven conditions in his notebook. Then the Imam asks.)`});
 await say(`The Prophet ﷺ said Islam is built on five: the Shahada, prayer, zakat, Hajj and fasting Ramadan. (Bukhari 8) You have laid the first stone.`,IM);
 await say(`Next is salat. From now on, when the real prayer time comes where YOU live, you will hear the adhan and the game will pause so you can go and pray. Choose your city in Settings (START menu).`,IM);
 await say(`Now go see Uncle Bilal by the wudu fountain, on the left.`,IM);
 imanAdd(2,`seeking knowledge`);G.f.ilmDay=G.day;
 G.ch=2;await chapter(2,'الصلاة','Salat','The Prayer')}
