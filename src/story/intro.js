/* src/story/intro.js
   Opening: Hamza wakes up, Mom calls him.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- INTRO ---------- */
async function intro(){
 await story([`In the name of Allah, the Most Merciful, the Especially Merciful.`,`This is the story of Hamza, a boy from Nour Village...`,`...who has just reached the age of responsibility, and is about to discover what it truly means to be a Muslim.`]);
 if(!P.bed){loadMap('bedroom',2,3,'down');P.bed=1}
 emote('me','zzz',2600);await sleep(1500);
 await say(`Hamza... Hamzaaa! Wake up, habibi — the sun is already up!`,`Mom (from the kitchen)`);
 emote('me','!',900);await sleep(700);
 await say(`(Hamza rubs his eyes and stretches.) Mmh... coming, Mama!`,'Hamza');
 getUp(4,4,'down');await sleep(450);
 await say(`Come to the kitchen, quickly — your father and I are waiting for you!`,`Mom (from the kitchen)`);
 G.f.wake=1;
 await say(`(Walk with the arrow keys or the D-pad. Go out through the doorway at the bottom of your room.)`);
}
async function familyScene(){if(G.f.introDone)return;const mom=npcs.find(n=>n.id==='mom');
 if(mom)mom.dir='left';emote('mom','heart',1600);
 await say(`There you are, my sleepy one! Sabah al-khayr, Hamza.`,`Mom`);
 await say(`Sabah an-nur, Mama! Assalamu alaykum, Baba!`,'Hamza');
 await say(`Wa alaykum assalam wa rahmatullah, son. Come here, sit with us.`,`Dad`);
 if(G.x===5&&G.y===2){await walkMe('dr');}G.dir='right';if(mom)mom.dir='left';await sleep(200);
 await say(`Habibi, do you know what today is? Today you are not a little boy anymore...`,`Mom`);
 await say(`Your father has something important to tell you.`,`Mom`);
 await say(`Son, you have grown. You have reached the age of responsibility — taklif. From now on, your good deeds and your mistakes are written as your own.`,`Dad`);
 await say(`Don't be afraid. Mistakes are how we learn. And the door of repentance is always open.`,`Dad`);
 await say(`This is for you: the IMAN ALBUM.`,`Dad`);
 sfx('card');await say(`Hamza received the IMAN ALBUM!`);
 await say(`The Prophet ﷺ said: "Faith has seventy-some branches. The highest is saying La ilaha illa Allah, the lowest is removing something harmful from the road, and modesty is a branch of faith." (Muslim 35)`,`Dad`);
 await say(`Each time you truly live one of these branches, it becomes a card in your album. And Islam stands on five pillars. Your journey is to build all five.`,`Dad`);
 emote('mom','heart',1400);await say(`And whatever happens out there, my son — a question, a fear, a mistake — come and tell us. This home is always open to you.`,`Mom`);
 await say(`Your grandfather is waiting for you on Lookout Hill, north of the village. He wants to show you the stars.`,`Mom`);
 await say(`(Press START — Enter — anytime to open the menu: your album, the journal with your goals, prayer times and settings.)`);
 if(mom)mom.dir='down';G.f.introDone=1;G.ch=1;await chapter(1,'التوحيد','Tawhid','The Oneness of Allah');
}
MAPS.home.onEnter=async()=>{if(G.ch===0&&G.f.wake&&!G.f.introDone)await familyScene()};
