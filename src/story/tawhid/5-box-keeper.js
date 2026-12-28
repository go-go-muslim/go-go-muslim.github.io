/* src/story/tawhid/5-box-keeper.js
   The box keeper Ssi Kharkhouri outside the battle.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- 5. the box keeper: Hamza leads, Grandpa behind ---------- */
async function hmadTalk(){const H=`Ssi Kharkhouri`;
 if(!T5ok()){if(has('nahr')&&!has('nasiha')&&G.day<=(G.f.t4day||0)){await say(`Hmph. Your grandfather talks too much. Come back another day, if you dare.`,H);return}
  await say(pick([`Put a coin in the box, child — for the baraka of Sidi Lahcen!`,`The jar fills itself, by the saint's blessing...`]),H);return}
 await say(`Hamza, today I will not speak first. You know the proofs now. Speak with wisdom — I am right behind you.`,`Grandpa`);
 const won=await debate({bg:'shrine',foe:{name:H,look:LK.hmad},ally:LK.grandpa,foeBar:`Doubt`,
  intro:[[`So, the grandson of the troublemaker. Go on — teach me, child!`,H]],
  rounds:[
   {claim:`Drop a coin in the box, and Sidi Lahcen will carry your du'a up to Allah!`,ref:'2:186',react:`...Near? Without anyone in between?`,
    opts:[[`Allah says: "I am near; I answer the call of the caller when he calls upon Me." (2:186) Nobody needs to carry our du'a.`,'proof',null,`"I am near" (2:186)`],[`You're a liar and a thief!`,'insult'],[`Your box is very ugly.`,'off']]},
   {claim:`The saints hear us from their graves — everybody knows that!`,ref:'35:14',react:`Hmph... but so many people believe it...`,
    opts:[[`Allah says about those called upon besides Him: "If you call them, they do not hear your call." (35:14)`,'proof',null,`"They do not hear your call" (35:14)`],[`Everybody knows you're cheating people!`,'insult'],[`I like candles too.`,'off']]},
   {claim:`Our grandparents did this for centuries! Who are you to change it?`,ref:'2:170',react:`...Our fathers... yes, that is what they said, in the Qur'an...`,
    opts:[[`The Qur'an warns those who say "we follow what we found our fathers doing." (2:170) Truth is followed for its proof, not for its age.`,'proof',null,`"What we found our fathers doing" (2:170)`],[`Your grandparents were ignorant!`,'insult'],[`My grandpa is right here.`,'off']]},
   {claim:`This money is for the baraka of the saint!`,ref:'9:60',react:`...The poor... I... hm.`,
    opts:[[`The dead don't need money. Allah tells us who charity is for: the poor and the needy... (9:60) Let's give it to them directly!`,'proof',null,`Charity is for the poor (9:60)`],[`It goes into your pocket, admit it!`,'insult'],[`Money is round.`,'off']]},
   {claim:`You are only a child! Respect your elders!`,ref:'Muslim 55',react:`...Sincere advice. Hm. You speak politely, I'll give you that.`,
    opts:[[`I do respect you, Ssi Kharkhouri — that's why I give you sincere advice. The Prophet ﷺ said: "The religion is sincere advice." (Muslim 55)`,'proof',null,`"The religion is sincere advice" (Muslim 55)`],[`And you are a cheat!`,'insult'],[`I'm nearly eleven.`,'off']]},
   {claim:`If you anger the saint, misfortune will strike your family!`,ref:'6:17',react:`...None can remove harm but He...`,
    opts:[[`"If Allah touches you with harm, none can remove it but He; and if He touches you with good, He has power over all things." (6:17)`,'proof',null,`"None can remove harm but He" (6:17)`],[`Curse yourself!`,'insult'],[`We have a cat at home.`,'off']]}]});
 if(!won){await say(`(Hamza's voice trembles. Grandpa gently puts a hand on his shoulder.) That's enough for today. Think it over, and we'll come back.`,`Grandpa`);return}
 await say(`(Ssi Kharkhouri lowers his eyes.) ...The truth is, most of the money goes into my pocket. I was afraid of losing my income.`,H);
 await say(`Allah is ar-Razzaq, the Provider. Open an honest stall, Ssi Kharkhouri — and give what you can of this money to the poor of the village.`,`Grandpa`);
 await say(`(The visitors who had gathered raise their hands — to Allah, directly. Lalla Zohra smiles through her tears.)`);
 await say(`You spoke with knowledge and good manners, Hamza. I only stood behind you. I am proud of you.`,`Grandpa`);
 await giveCard('nasiha');await codeReveal(2);imanAdd(2,`standing up for the truth`)}
