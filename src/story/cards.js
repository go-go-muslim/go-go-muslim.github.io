/* src/story/cards.js
   Iman cards (branches of faith) with their proofs.
   (All files share one scope and load in the order of src/manifest.json.) */

/* ---------- CARDS ---------- */
CARDS={
 tawhid:{n:`La ilaha illa Allah`,ar:`التوحيد`,type:'Nur',pw:85,d:`The highest branch of faith: nothing and no one deserves worship except Allah, the One.`,src:`Sahih Muslim 35`},
 tafakkur:{n:`Reflection`,ar:`التفكر`,type:'Ilm',pw:40,d:`Pondering the heavens and the earth leads the heart to its Creator.`,src:`Qur'an 3:190–191`},
 yaqin:{n:`Certainty`,ar:`اليقين`,type:'Ilm',pw:50,d:`Nothing comes from nothing: creation points to its Creator.`,src:`Qur'an 52:35`},
 birr:{n:`Kindness to parents`,ar:`بر الوالدين`,type:'Rahma',pw:50,d:`Not even an "uff" to them — serve them with noble, gentle words.`,src:`Qur'an 17:23–24`},
 sidq:{n:`Truthfulness`,ar:`الصدق`,type:'Sidq',pw:55,d:`Truthfulness leads to goodness, and goodness leads to Paradise.`,src:`Sahih al-Bukhari 6094`},
 ilm:{n:`Seeking knowledge`,ar:`طلب العلم`,type:'Ilm',pw:45,d:`Seeking knowledge is a duty on every Muslim. The first word revealed was "Read!"`,src:`Ibn Majah 224 · Qur'an 96:1`},
 tabassum:{n:`A smile is charity`,ar:`التبسم`,type:'Karam',pw:35,d:`Your smile in your brother's face is a charity.`,src:`Jami' at-Tirmidhi 1956`},
 adha:{n:`Removing harm from the road`,ar:`إماطة الأذى`,type:'Himma',pw:35,d:`The lowest branch of faith — and a man was forgiven for moving a thorny branch.`,src:`Sahih Muslim 35 · al-Bukhari 652`},
 rahma:{n:`Mercy to animals`,ar:`الرحمة بالحيوان`,type:'Rahma',pw:45,d:`A man gave water to a thirsty dog, and Allah forgave him.`,src:`Sahih al-Bukhari 2363`},
 haya:{n:`Modesty & permission`,ar:`الحياء`,type:'Tawadu',pw:45,d:`Modesty is a branch of faith. Knock, greet, and wait before you enter.`,src:`Sahih Muslim 35 · Qur'an 24:27`},
 khuluq:{n:`Good character with all`,ar:`حسن الخلق`,type:'Rahma',pw:55,d:`Be kind and just to parents and neighbours, even when they do not share your faith.`,src:`Qur'an 31:15, 60:8 · al-Bukhari 2620`},
 taharah:{n:`Purity`,ar:`الطهارة`,type:'Himma',pw:50,d:`Purity is half of faith. Wudu prepares you to stand before Allah.`,src:`Sahih Muslim 223 · Qur'an 5:6`},
 salat:{n:`Prayer`,ar:`الصلاة`,type:'Nur',pw:75,d:`A pillar of Islam: five daily prayers, your meeting with your Lord.`,src:`Sahih al-Bukhari 8`},
 khushu:{n:`Calm in prayer`,ar:`الخشوع`,type:'Tawadu',pw:55,d:`Be still in every position. Prayer is a conversation, not a race.`,src:`Qur'an 23:1–2 · al-Bukhari 757`},
 janaza:{n:`Following funerals`,ar:`اتباع الجنائز`,type:'Sabr',pw:50,d:`Praying for the deceased and comforting the family are rights of a Muslim.`,src:`Sahih al-Bukhari 1325`},
 ikhlas:{n:`Sincerity`,ar:`الإخلاص`,type:'Sidq',pw:55,d:`Fasting is a secret between you and Allah: "Fasting is for Me, and I will reward it."`,src:`Sahih al-Bukhari 1904 (hadith qudsi)`},
 sabr:{n:`Patience & self-control`,ar:`الصبر`,type:'Sabr',pw:60,d:`The strong one is the one who controls himself when angry.`,src:`Sahih al-Bukhari 6114`},
 afw:{n:`Forgiving others`,ar:`العفو`,type:'Rahma',pw:55,d:`Whoever pardons and makes peace, his reward is with Allah.`,src:`Qur'an 42:40`},
 jar:{n:`Honouring the neighbour`,ar:`إكرام الجار`,type:'Karam',pw:50,d:`Jibril kept advising about the neighbour — Muslim or not.`,src:`al-Bukhari 6014 · Abu Dawud 5152`},
 shukr:{n:`Gratitude`,ar:`الشكر`,type:'Nur',pw:55,d:`Eid is joy and thanks to Allah for guiding us through the month.`,src:`Qur'an 2:185`},
 sawm:{n:`Fasting`,ar:`الصيام`,type:'Sabr',pw:75,d:`A pillar of Islam: fasting Ramadan from dawn to sunset, for Allah.`,src:`Qur'an 2:183–185`},
 tawba:{n:`Repentance`,ar:`التوبة`,type:'Nur',pw:40,d:`Every child of Adam errs; the best of those who err are those who repent.`,src:`Jami' at-Tirmidhi 2499`},
 zakat:{n:`Zakat`,ar:`الزكاة`,type:'Karam',pw:80,d:`A pillar of Islam: a set share of wealth, purified and given to those who have a right to it.`,src:`Qur'an 9:60, 9:103`},
 sadaqa:{n:`Charity with dignity`,ar:`الصدقة`,type:'Karam',pw:60,d:`Do not spoil your charity with reminders or hurt.`,src:`Qur'an 2:264`},
 tawakkul:{n:`Trust in Allah`,ar:`التوكل`,type:'Nur',pw:60,d:`Make every effort, then rely on Allah — like the birds that leave hungry and return full.`,src:`Jami' at-Tirmidhi 2344`},
 shajaa:{n:`Courage`,ar:`الشجاعة`,type:'Himma',pw:55,d:`"The strong believer is better and more beloved to Allah than the weak one. Seek Allah's help and do not give up."`,src:`Sahih Muslim 2664`},
 ihsan:{n:`Excellence (ihsan)`,ar:`الإحسان`,type:'Rahma',pw:50,d:`"Allah has prescribed excellence in everything" — even when stopping a harmful creature: one quick strike, no cruelty.`,src:`Sahih Muslim 1955 · Abu Dawud 921`},
 nasr:{n:`Standing up for the oppressed`,ar:`نصرة المظلوم`,type:'Sidq',pw:55,d:`"Help your brother, oppressor or oppressed" — you help the oppressor by stopping him.`,src:`Sahih al-Bukhari 2444`},
 hajj:{n:`Hajj`,ar:`الحج`,type:'Nur',pw:90,d:`A pillar of Islam: pilgrimage to Makkah, once in a lifetime for whoever is able.`,src:`Qur'an 3:97 · al-Bukhari 1773`}
};
CARD_ORDER=['tawhid','tafakkur','yaqin','birr','sidq','ilm','tabassum','adha','rahma','haya','khuluq','shajaa','ihsan','nasr','taharah','salat','khushu','janaza','ikhlas','sabr','afw','jar','shukr','sawm','tawba','zakat','sadaqa','tawakkul','hajj'];
NAMES={
 khaliq:{t:`Al-Khaliq`,ar:`الخالق`,m:`The Creator`,d:`He brought everything into being — stars, moon and sun included. (59:24)`},
 rahim:{t:`Ar-Rahim`,ar:`الرحيم`,m:`The Especially Merciful`,d:`Allah made mercy in a hundred parts and sent down one; by it a mother animal lifts her hoof from her little one. (Bukhari 6000)`},
 sami:{t:`As-Sami'`,ar:`السميع`,m:`The All-Hearing`,d:`He hears every voice, even a whisper: "I am with you both, I hear and I see." (20:46)`},
 basir:{t:`Al-Basir`,ar:`البصير`,m:`The All-Seeing`,d:`"Vision does not reach Him, but He reaches all vision." (6:103)`},
 alim:{t:`Al-'Alim`,ar:`العليم`,m:`The All-Knowing`,d:`"Not a leaf falls but He knows it." (6:59)`},
 razzaq:{t:`Ar-Razzaq`,ar:`الرزاق`,m:`The Provider`,d:`"Allah is the Provider, the Lord of strength." (51:58)`},
 ahad:{t:`Al-Ahad`,ar:`الأحد`,m:`The One`,d:`"Say: He is Allah, the One... and there is none comparable to Him." (112)`},
 ghafur:{t:`Al-Ghafur`,ar:`الغفور`,m:`The All-Forgiving`,d:`"Do not despair of Allah's mercy; Allah forgives all sins." (39:53)`}
};
NAME_ORDER=['khaliq','ahad','rahim','sami','basir','alim','razzaq','ghafur'];
const CH1N=['khaliq','ahad','rahim','sami','basir','alim','razzaq'];
