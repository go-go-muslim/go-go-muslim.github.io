/* src/story/real-dangers.js
   Wolf, scorpion and bully encounters.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- REAL DANGERS ---------- */
DANGER={
 wolf:{name:'Wolf',ar:'الذئب',hp:46,c:'#6e737e',bg:'#3a5a3a',atk:[5,8],acts:['staff','stone','shout','protect','help'],dmg:{staff:16,stone:11,shout:7,help:13},
  msg:{staff:`Hamza swings the shepherd's staff with all his strength!`,stone:`Hamza throws a stone at the wolf!`,shout:`Hamza stands tall, waves his arms and shouts! Wolves fear a bold shepherd.`,help:`"Yassine! Over here!" Yassine runs up throwing stones, and his dog barks!`},no:{},
  protect:`Hamza stands between the wolf and the lambs. He will take the blow, not them.`,
  intro:`A grey wolf creeps out of the bushes, eyes fixed on a little lamb!`,
  lines:[`The wolf snarls and lunges at Hamza!`,`The wolf circles him, snapping its jaws!`,`The wolf leaps toward the lambs!`],
  noRun:`Hamza can't leave the lambs alone with a wolf!`,
  win:`The wolf yelps and runs back into the hills. Hamza doesn't chase it: the goal was to protect the flock, not to hurt for nothing.`,
  lose:`The wolf knocks Hamza down... Yassine's father arrives and chases it away.`},
 scorpion:{name:'Scorpion',ar:'العقرب',hp:20,c:'#8a5a2a',bg:'#6a4a2a',atk:[4,7],acts:['sandal','stone','shout','protect'],dmg:{sandal:22,stone:12},
  msg:{sandal:`Hamza strikes once, hard and fast, with his sandal!`,stone:`Hamza drops a heavy stone on it!`},
  no:{shout:`Hamza shouts... The scorpion doesn't care at all! Some dangers can't be scared away — you have to act.`},
  protect:`Hamza pulls Ilyas's little brother back, away from the tail.`,
  intro:`A black scorpion scuttles out from under a stone, right next to the children's toys!`,
  lines:[`The scorpion raises its tail... and stings!`,`The scorpion snaps its claws!`,`It scuttles closer, tail ready!`],
  noRun:`A child is right there — Hamza can't leave!`,
  win:`One quick blow, and the danger is gone. The Prophet ﷺ allowed killing a scorpion or a snake that threatens people, even during prayer (Abu Dawud 921) — but always with ihsan: quickly, without cruelty and without playing with it (Muslim 1955).`,
  lose:`Ouch, a sting! Ilyas runs over with cold water and medicine... it will heal, but it hurts.`},
 bully:{name:'Tariq',ar:'طارق',hp:40,c:'#c04040',bg:'#5a4a6a',atk:[4,6],acts:['words','protect','help','push','bat'],helpEnds:true,dmg:{words:11,push:13},
  msg:{words:`Hamza looks Tariq in the eyes: "Stop. Leave him alone. This is wrong."`,push:`Tariq grabs Hamza — Hamza pushes him back, just enough to break free.`},no:{},
  protect:`Hamza steps in front of Zayd and raises his arms to block.`,
  help:`Hamza shouts: "Uncle Bilal! Help!" Footsteps are coming...`,
  helpArrive:`Uncle Bilal arrives: "What is going on here?!" Tariq freezes and lets go of the bag.`,
  intro:`Tariq, a big teenager, has grabbed little Zayd's bag and is pushing him around!`,
  lines:[`Tariq shoves Hamza hard!`,`Tariq: "What are you gonna do about it, huh?"`,`Tariq tries to snatch the bag again!`],
  noRun:`Zayd is crying — Hamza won't abandon him.`,
  win:`Tariq lets go of the bag and steps back, ashamed. "...Fine. Sorry."`,
  lose:`Tariq runs off laughing... Uncle Bilal finds the boys and brings Zayd's bag back. Next time, call for help sooner!`}
};
async function wolfEvent(){emote('yassine','!',1500);anim('yassine','hop',700);
 await say(`Hamza! Quick! A wolf is creeping toward my lambs!`,`Yassine`);
 if(!G.bag.staff){await say(`Take my spare shepherd's staff!`,`Yassine`);G.bag.staff=1;sfx('card');await say(`Hamza received a shepherd's staff!`)}
 await quiz(`What is the right attitude?`,[`Just make du'a and wait — Allah will handle the wolf.`,`Make du'a AND act: protect the lambs with the staff.`,`Run away — it's not my flock.`],1,`"Tie your camel, and trust." (Tirmidhi 2517) Du'a and action go together.`,[`Du'a is powerful — but the Prophet ﷺ taught us to take the means too: "Tie it, and trust." (Tirmidhi 2517)`,``,`Helping your neighbour protect what is his is a good deed. Don't abandon him!`],`Yassine`);
 const r=await dangerBattle('wolf',true);if(r!=='win')return;
 emote('yassine','heart',2500);await say(`You saved my lambs, Hamza! Keep the staff — it's yours now.`,`Yassine`);await giveCard('shajaa')}
async function scorpionEvent(){emote('ilyas','!',1500);
 await say(`Hamza, careful! A scorpion is hiding near my little brother's toys!`,`Ilyas`);
 await quiz(`Is it allowed to kill a scorpion?`,[`No, every animal must be left alone.`,`Yes, if it threatens people — quickly, without cruelty.`,`Yes, and it's fun to torture it first.`],1,null,[`We must be merciful to animals — but the Prophet ﷺ allowed killing harmful ones like scorpions and snakes, even during prayer. (Abu Dawud 921)`,``,`Never! "Allah has prescribed excellence in everything." (Muslim 1955) No cruelty, ever.`],`Ilyas`);
 const r=await dangerBattle('scorpion',true);if(r!=='win')return;
 emote('ilyas','note',2000);await say(`Phew! Thank you, Hamza. My little brother can play safely now.`,`Ilyas`);await giveCard('ihsan')}
async function bullyEvent(){emote('zayd','sweat',3000);emote('tariq','anger',3000);anim('tariq','shake',1200);
 await say(`Give me your bag, shorty! Or else...`,`Tariq`);
 await say(`Hamza! Help! He took my bag!`,`Zayd`);
 await quiz(`What should Hamza do?`,[`Pretend not to see — it's not my problem.`,`Grab a stick and beat Tariq.`,`Step in, speak firmly, protect Zayd — and call an adult if needed.`],2,`The Prophet ﷺ said: "Help your brother, whether he is an oppressor or oppressed." They asked how to help an oppressor. He said: "By stopping him." (Bukhari 2444)`,[`Ignoring injustice when you can help is not the way of a believer. Think again.`,`Defending is allowed, but only with what is needed to stop the harm — no revenge, no excess. (2:190)`,``]);
 const r=await dangerBattle('bully',true);if(r!=='win')return;
 await quiz(`Tariq looks down, ashamed. What now?`,[`Laugh at him in front of everyone.`,`Accept his apology — and still tell an adult so it doesn't happen again.`],1,null,`Humiliating him would turn you into the bully. Be firm, but fair.`);
 emote('zayd','heart',2500);await say(`Thank you, Hamza! You were so brave.`,`Zayd`);await giveCard('nasr')}
