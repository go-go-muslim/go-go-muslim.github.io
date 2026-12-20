/* src/story/tawhid/6-sorcerer.js
   Step 6: the sorcerer, Hamza alone with the Qur'an.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- 6. the sorcerer: Hamza alone with the Qur'an ---------- */
async function sahirTalk(){const S=`The Forest "Fqih"`;
 await say(`(The man mumbles strange words over a bowl of smoke.) Ya-shamhurish... ta-latash... 'ayn-qaf-dal... This is the Qur'an of the ancients!`,S);
 await say(`Who's there? A child? Go home, before the jinn I command take notice of you!`,S);
 await say(`(Hamza's heart pounds. Grandpa isn't here. But he remembers: the Qur'an is in his heart.)`);
 const won=await debate({bg:'forest',foe:{name:S,look:LK.sahir},foeBar:`Tricks`,
  intro:[[`Bismillah. I seek refuge in Allah from the accursed Shaytan.`,'Hamza'],[`Hahaha! Let's see what your little words can do against MY powers!`,S]],
  rounds:[
   {claim:`(mumbling) Ya-shamhurish ta-latash... These are secret verses!`,ref:'12:2',c:'60,30,90',react:`H-how do you know my words aren't...`,
    opts:[[`That's not the Qur'an! Allah sent it down as "a clear Arabic Qur'an" (12:2) — no secret gibberish. Listen: "Al-hamdu lillahi rabbi l-'alamin..."`,'proof',null,`"A clear Arabic Qur'an" (12:2)`],[`You sound like a goat!`,'insult'],[`Can I warm my hands at your fire?`,'off']]},
   {claim:`I know your future and all your secrets!`,ref:'27:65',c:'60,30,90',react:`Grr... the unseen...`,
    opts:[[`"No one in the heavens or on earth knows the unseen except Allah." (27:65)`,'proof',null,`"None knows the unseen but Allah" (27:65)`],[`Then guess what I think of you!`,'insult'],[`I'm going to be a doctor.`,'off']]},
   {claim:`(He throws powder in the fire — black smoke and terrible voices fill the clearing!)`,ref:'2:255',c:'20,10,40',react:`The... the smoke won't come near you...`,
    opts:[[`(Hamza recites Ayat al-Kursi.) "Allahu la ilaha illa huwa l-Hayyu l-Qayyum..." (2:255) Whoever recites it is protected by Allah. (Bukhari 2311)`,'proof',null,`Recite Ayat al-Kursi (2:255)`],[`Your smoke stinks!`,'insult'],[`I'll hold my breath for a long time.`,'off']]},
   {claim:`Buy my talisman! It brings luck, love and money!`,ref:'2:102',c:'90,60,20',react:`...Only by Allah's permission...`,
    opts:[[`"They cannot harm anyone except by Allah's permission." (2:102) And "whoever relies on Allah, He is sufficient for him." (65:3)`,'proof',null,`"Only by Allah's permission" (2:102)`],[`Nobody would love you anyway!`,'insult'],[`How much does it cost?`,'off']]},
   {claim:`Pay me, or I will curse your whole family!`,ref:'113 · 114',c:'40,10,60',react:`No... no... my curses... nothing!`,
    opts:[[`"Say: I seek refuge in the Lord of the daybreak... from the evil of those who blow on knots." (113) "Say: I seek refuge in the Lord of mankind..." (114)`,'proof',null,`Recite al-Falaq and an-Nas`],[`I'll curse you back!`,'insult'],[`My family is very big.`,'off']]},
   {claim:`I am more powerful than all the fuqaha! My magic never fails!`,ref:'10:81',dmg:30,c:'60,30,90',react:`AAAH!`,
    opts:[[`Musa told Pharaoh's magicians: "What you have brought is magic — Allah will expose its falsehood." (10:81) "The magician will never succeed, wherever he goes." (20:69)`,'proof',null,`"Allah will expose its falsehood" (10:81)`],[`You're a clown!`,'insult'],[`Musa? Is he your friend?`,'off']]}]});
 if(!won){await say(`(The smoke stings Hamza's eyes and his voice falters. He runs back home to read more Qur'an — he'll return stronger.)`);await go('hill',1,9,'right');return}
 await say(`(The fire dies down. The man falls to his knees.) Enough... enough. I've been lying to people for years. My "powers" are only tricks.`,S);
 await say(`Allah forgives those who return to Him: "O My servants who have wronged themselves, do not despair of the mercy of Allah." (39:53) Give the money back, and burn your talismans.`,'Hamza');
 emote('sahir','!',1200);await say(`(He throws his talismans into the fire and gives the young woman her savings back.)`);
 await say(`Thank you, little brother. I came here afraid. I leave with a stronger heart.`,`Young woman`);
 G.f.sahirDone=1;await giveCard('ruqya');imanAdd(3,`a heart that relies on Allah`);
 await say(`(At home, Grandpa hears the whole story. His eyes shine.) At first you repeated my words. Then you spoke to your friends in the dark forest. Then you stood beside me at the darih. And today... you stood alone with the Book of Allah. You have grown, Hamza.`,`Grandpa`)}
