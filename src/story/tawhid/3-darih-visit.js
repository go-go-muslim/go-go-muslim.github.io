/* src/story/tawhid/3-darih-visit.js
   Steps 3-4: the darih with Grandpa (du'a, sacrifice).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- 3 + 4. the shrine with Grandpa ---------- */
async function grandpaInvite(){await say(`Hamza, today you come with me to the darih of Sidi Lahcen, beyond the fields. Visiting graves is good: the Prophet ﷺ said, "Visit the graves, for they remind you of the Hereafter." (Muslim 976)`,`Grandpa`);
 await say(`But people there call on the dead man, sacrifice for him and fill a jar with money. We go to give da'wa — with wisdom and kindness. Stay close to me, watch, and learn.`,`Grandpa`);G.f.t3s=1}
async function zohraTalk(){if(!G.f.t3s){await say(`Ya Sidi Lahcen... ya Sidi Lahcen, give me a child... I'll bring you candles every week...`,`Lalla Zohra`);return}await grandpaShrineTalk()}
async function grandpaShrineTalk(){const GP=`Grandpa`,Z=`Lalla Zohra`;
 if(T5ok())return hmadTalk();
 if(!T3ok()){await say(pick([`Greet the dead, make du'a for them, and ask your needs from Allah alone.`,`The best way to honour a righteous man is to follow what he followed: the Qur'an and the Sunnah.`]),GP);return}
 await say(`Listen, Hamza. Do you hear that woman?`,GP);
 await say(`Ya Sidi Lahcen, you are close to Allah — give me a child! I'll bring you candles every week!`,Z);
 await say(`Sister, may Allah grant you what you wish. But Sidi Lahcen — may Allah have mercy on him — is a servant of Allah who has died. He cannot hear you, nor give you anything.`,GP);
 await say(`Allah says: "Those you call upon besides Him... if you call them, they do not hear your call; and if they heard, they could not answer you." (35:14)`,GP);
 await say(`But I am a sinner... Allah won't listen to someone like me directly.`,Z);
 await say(`(Grandpa looks at Hamza. Hamza remembers a verse from the stars lesson...)`);
 await quiz(`Which verse should Hamza whisper to Grandpa?`,[`"When My servants ask you about Me — I am near. I answer the call of the caller when he calls upon Me." (2:186)`,`"Seek a saint to speak to Me for you."`,`"Only scholars may call upon Me."`],0,null,`Those words are not in the Qur'an. Which verse says Allah is near?`);
 await say(`"When My servants ask you about Me, I am near. I answer the call of the caller when he calls upon Me." (2:186) There is no doorkeeper between you and Allah, sister. And He says: "Call upon Me; I will answer you." (40:60)`,GP);
 emote('zohra','heart',1800);await say(`(Lalla Zohra raises her hands to the sky, tears in her eyes.) Ya Allah... ya Allah, You are the One who hears...`,Z);
 await say(`Now, Hamza, let us visit the dead the right way: we greet them and pray FOR them, not TO them. Repeat after me.`,GP);
 await say(`"As-salamu 'alaykum, people of these dwellings, believers and Muslims. And we, if Allah wills, will join you." (Muslim 975)`,'Hamza');
 await giveCard('dua');
 /* 4. the sacrifice */
 await fadeOut();G.f.t4on=1;refreshNpcs(true);await fadeIn();
 await say(`Make way! We've brought a sheep and a rooster to slaughter for Sidi Lahcen, so that he heals my son!`,`Si Kaddour`);
 const a=await ask(`The man leads the sheep towards the tomb. What does Hamza do?`,[`Gently hold the sheep's rope and wait for Grandpa.`,`Shout at the man.`,`Run away.`]);
 if(a!==0){G.mistakes++;await say(a===1?`Shouting only makes people angry. Grandpa says: "Gentleness adorns everything." (Muslim 2594)`:`Hamza is frightened — but Grandpa signals him to come back and stay close.`)}
 emote('me','!',1000);await say(`(Hamza steps in front of the sheep and holds its rope. Grandpa places a calm hand on the man's shoulder.)`);
 await say(`Brother, may Allah heal your son. But a sacrifice is worship — and worship is for Allah alone. "Say: my prayer, my sacrifice, my life and my death are for Allah, Lord of the worlds; He has no partner." (6:162-163)`,GP);
 await say(`And the Prophet ﷺ said: "Allah has cursed whoever sacrifices for other than Allah." (Muslim 1978)`,GP);
 await say(`But my son is ill! I would do anything...`,`Si Kaddour`);
 await say(`Then take him to the doctor — that is the means Allah created. Make du'a for him yourself, at night. And if you wish, slaughter this sheep at home, in the name of Allah, and give its meat to the poor as charity.`,GP);
 emote('kaddour','?',1200);await say(`...In the name of Allah, at home, for the poor. Yes. That I can do with a clear heart.`,`Si Kaddour`);
 G.f.roosterLoose=1;emote('rooster','!',1400);await say(`(Suddenly the rooster flaps out of Lalla Fatna's arms and runs off!) My rooster! Catch it, boy!`,`Lalla Fatna`)}
async function roosterTalk(){if(!G.f.t4on||G.f.roosterBack)return;sfx('ok');G.f.roosterBack=1;refreshNpcs(true);
 await say(`Gotcha! Hamza catches the rooster and brings it back to Lalla Fatna.`);
 await say(`Thank you, my son. And I heard your grandfather... I'll keep my rooster for its eggs, and make du'a to Allah myself.`,`Lalla Fatna`);
 await say(`You did well today, Hamza. You helped, you listened, you kept calm. One day soon, you will be the one who speaks.`,`Grandpa`);
 G.f.t4on=0;G.f.t4day=G.day;refreshNpcs(true);await giveCard('nahr');
 await darihBattle();
 await say(`(Grandpa lifts the heavy jar and turns to the crowd.) This money was given in ignorance — let it reach the poor of Nour Village, as Allah commands. (9:60)`,`Grandpa`);
 emote('zohra','heart',1600);await say(`(The visitors raise their hands — to Allah, directly. Lalla Zohra smiles through her tears.)`);
 await say(`Did you see, Hamza? No anger, no insults — only the Book of Allah, said with gentleness. One day soon, you will be the one who speaks.`,`Grandpa`);
 await giveCard('nasiha');imanAdd(2,`standing up for the truth`);await codeReveal(2);
 if(G.ch===1)await say(`Now go to Imam Yusuf at the mosque. He has a question for you.`,`Grandpa`);refreshNpcs(true)}
