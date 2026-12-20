/* src/story/tawhid/1-merchant.js
   Step 1: the merchant who swears by everything.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- 1. the merchant who swears by everything ---------- */
async function brahimTalk(){const B=`Si Brahim`;
 if(!T1ok()){await say(pick([`Fresh oranges, sweet and honest — wallahi... I mean: billahi, they're good!`,`"The honest, trustworthy merchant will be with the prophets and the truthful." My father taught me that.`,`Business is good when the scale is fair.`]),B);return}
 await say(`Oranges! The sweetest in Morocco! By my mother's life, you won't find better! By the Prophet, half price — just for you!`,B);
 await say(`(Hamza remembers something Grandpa told him about swearing...)`);
 await quiz(`What did Grandpa teach Hamza about oaths?`,[`Swear only by Allah — or keep silent.`,`Swearing by your mother is fine if you're honest.`,`Swear by whatever you love most.`],0,null,`Think again: Grandpa said the Prophet ﷺ only allowed one kind of oath.`);
 await say(`Ammi Brahim... my grandfather told me that the Prophet ﷺ said: "Whoever swears, let him swear by Allah or keep silent." (Bukhari 6646) We can't swear by our mothers, or even by the Prophet ﷺ — only by our Lord.`,'Hamza');
 emote('brahim','?',1400);await say(`Hm! A little scholar! You know... you're right. It's a habit from my youth.`,B);
 const a=await ask(`How does Hamza answer?`,[`Smile, and thank him for listening.`,`Tell the whole market that he is a sinner.`]);
 if(a===1){G.mistakes++;await say(`No — advice is given privately and kindly, not to shame someone in front of everyone.`);}
 await say(`Thank you for listening, Ammi Brahim. Grandpa says advice is a gift.`,'Hamza');
 await say(`And I'll be careful even with "billahi": the Prophet ﷺ warned merchants against swearing too much when selling. (Muslim 1607) Take this orange, little scholar!`,B);
 G.bag.dates=(G.bag.dates||0)+1;await giveCard('qasam');
 await say(`(Hamza feels proud — he repeated Grandpa's words, and they worked. Now, at home, someone is waiting...)`)}
