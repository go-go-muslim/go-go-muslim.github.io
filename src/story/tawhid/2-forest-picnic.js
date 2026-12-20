/* src/story/tawhid/2-forest-picnic.js
   Step 2: the forest picnic, lost at night, the amulets.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- 2. the forest picnic: lost at night, and the amulets ---------- */
function drawPicnic(x,y){g.fillStyle='rgba(30,20,10,.2)';g.fillRect(x-3,y+5,22,10);g.fillStyle='#c8463c';g.fillRect(x-4,y+3,22,10);g.fillStyle='#f2e6c8';for(let i=0;i<22;i+=4)for(let j=0;j<10;j+=4)if(((i+j)/4)%2<1)g.fillRect(x-4+i,y+3+j,2,2);
 g.fillStyle='#8a5a30';g.fillRect(x+1,y+3,7,5);g.fillStyle='#a8723e';g.fillRect(x+1,y+3,7,1.4);g.strokeStyle='#6a4020';g.lineWidth=.8;g.beginPath();g.arc(x+4.5,y+3,3,Math.PI,0);g.stroke();
 g.fillStyle='#c9c9d6';g.beginPath();g.ellipse(x+12,y+7,2.4,2,0,0,7);g.fill();g.fillStyle='#e8a33a';g.beginPath();g.arc(x+14.5,y+10.5,1.2,0,7);g.arc(x+11.5,y+11,1.2,0,7);g.fill()}
async function mehdiTalk(){const M=`Cousin Mehdi`,A=`Anas`,Y=`Youssef`;
 if(G.map==='home'&&!G.f.t2s){await say(`Hamza! It's me, Mehdi — I came from Casablanca for a few days!`,M);
  await say(`Listen: Anas, Youssef and I planned a picnic in the cedar forest this afternoon — msemmen, mint tea, oranges! They're already on their way.`,M);
  await say(`Take the path on the west side of Lookout Hill. Don't be late!`,M);G.f.t2s=1;refreshNpcs(true);return}
 if(G.map!=='forest')return;
 {const p=GPT();if(!(G.gm>p.asr-60&&G.gm<p.set-45))await setClock(p.asr+15,`Mid-afternoon: the friends meet in the cedar forest.`)}
 await say(`There you are! Sit, sit — the tea is still hot.`,M);
 await quiz(`Everyone reaches for the msemmen. What does Hamza say first?`,[`"Bismillah!" — and eat with the right hand, from what is in front of you.`,`Nothing — grab the biggest piece!`],0,null,`The Prophet ﷺ taught: "Say Bismillah, eat with your right hand, and eat from what is in front of you." (al-Bukhari 5376)`);
 await say(`Bismillah! ...Mmm. Then they chase a squirrel, then another, deeper and deeper between the cedars...`);
 await fadeOut();G.f.forestDusk=1;await setClock(GPT().set+10);await fadeIn();await say(`(The sun goes down. Shadows creep between the trees. An owl hoots. Nobody knows which way they came.)`);shake(300,1);
 emote('yousF','!',1400);await say(`W-we're lost! Everything looks the same in the dark!`,Y);
 emote('mehdi','sweat',1400);await say(`Don't worry. I've got this — my aunt gave it to me: a leather hirz. It keeps away the jinn!`,M);
 emote('anasF','?',1400);await say(`And I have my blue eye on my wrist! Nothing bad can happen to us. Hamza, do you have one?`,A);
 await quiz(`What should Hamza say?`,[`Protection comes from Allah alone — an amulet can't protect us.`,`Great — hold it tight!`,`Let's buy more of them tomorrow.`],0,null,`Think about who really protects us.`);
 await say(`Friends... the Prophet ﷺ said: "Whoever hangs an amulet has committed shirk." (Ahmad 17422) And: "Whoever hangs something will be left to it." (at-Tirmidhi 2072) A piece of leather or a blue bead can't protect anyone. Only Allah can.`,'Hamza');
 await say(`But then what do we do? It's dark!`,Y);
 await say(`We say what the Prophet ﷺ taught: "Bismillahi lladhi la yadurru ma'a smihi shay'un fi l-ardi wa la fi s-sama'i wa huwa s-Sami'u l-'Alim." Whoever says it three times, nothing will harm him. (Abu Dawud 5088)`,'Hamza');
 await say(`(The four friends say it together, three times. Their voices are shaky — then calmer.)`);
 await say(`OK... but we are still lost!`,A);
 await say(`(Hamza looks up through the cedars. The sky is full of stars — just like the night on Lookout Hill with Grandpa.)`);
 await quiz(`How can they find the way home?`,[`Use the stars: Allah made them signs to guide us (16:16).`,`Ask the amulet to show the way.`,`Split up and run in every direction.`],0,null,`Remember the night with Grandpa on Lookout Hill...`);
 await say(`Allah says: "And landmarks — and by the stars they find their way." (16:16) Grandpa showed me the North Star: it never moves. The village is to the east of the forest — so we keep the North Star on our left!`,'Hamza');
 await say(`And Mehdi, your phone has a torch. That's a real means — like tying the camel, then trusting Allah.`,'Hamza');
 emote('mehdi','heart',1600);await say(`(Mehdi slowly takes off his hirz. Anas unties the blue bead from his wrist.) You know what? I feel calmer already.`,M);
 await fadeOut();G.f.forestDusk=0;await say(`By the light of the torch and the stars, the four friends walk home safely, reciting al-Falaq and an-Nas.`);G.f.t2day=G.day;loadMap('home',6,6,'up');await setClock(GPT().isha+30);await fadeIn();
 await giveCard('tamima');await say(`(Tonight, Hamza spoke on his own for the first time. His heart was beating — but his words were clear.)`);
 await say(`I heard everything, Hamza. MashaAllah... Sleep now. Tomorrow, come with me: I want to take you somewhere.`,`Grandpa`)}
