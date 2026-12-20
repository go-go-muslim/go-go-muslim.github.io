/* src/lessons/school-science.js
   School: science lessons.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- SCIENCE ---------- */
const SCI=[
 {b:`sun → vapour → cloud → rain`,l:[`The water cycle. The sun heats the sea; the water turns into invisible vapour and rises.`,`High up, the air is cold: the vapour becomes tiny droplets — a cloud. When the droplets join and grow heavy, they fall as rain.`,`Allah says: "Do you not see that Allah drives the clouds, then joins them together, then piles them up, and you see the rain come out from within them?" (24:43)`],
  who:['stuA',`Lina`,`So the rain that waters Ilyas's corn was once in the sea?`],ans:`Maybe, Lina! The same water travels round and round. Nothing is wasted in Allah's creation.`,
  q:[[`What turns sea water into vapour?`,[`The heat of the sun`,`The wind only`,`The fish`],0]]},
 {b:`☀ + 💧 + air → 🌱`,l:[`Plants make their own food! Their leaves use sunlight, water from the roots and air to make sugar.`,`While they do this, they give out oxygen — the gas we breathe. This is called photosynthesis.`],
  who:['stuC',`Youssef`,`So plants eat the soil?`],ans:`Not exactly, Youssef. They take water and minerals from the soil, but they make their food in their leaves with sunlight.`,
  q:[[`What do plants give out that we need to breathe?`,[`Oxygen`,`Smoke`,`Salt`],0],[`Where do plants make their food?`,[`In their leaves`,`In their flowers only`,`Under the ground`],0]]},
 {b:`🌑 🌒 🌓 🌕`,l:[`The moon has no light of its own: it reflects the light of the sun.`,`As it travels around the Earth, we see more or less of its lit side: these are the phases of the moon.`,`From one new crescent to the next takes about 29 or 30 days. That's why the Islamic months have 29 or 30 days. Allah made the moon "so that you may know the number of years and the reckoning." (10:5)`],
  who:['karim',`Karim`,`The moon shines like a lamp!`],ans:`It looks like it, Karim — but it's like a mirror: it sends back the light of the sun.`,
  q:[[`Where does the moon's light come from?`,[`It reflects the sun's light`,`It makes its own light`,`From the stars`],0],[`How many days does an Islamic month have?`,[`29 or 30`,`Always 31`,`15`],0]]},
 {b:`❤ → 🩸 → O₂`,l:[`Your heart is a muscle about the size of your fist. It never stops: for a child, it beats around 80 to 100 times every minute.`,`With each beat it pumps blood all around your body. The blood carries oxygen and food to every part of you.`],
  who:['stuB',`Sara`,`Does the heart stop when we sleep?`],ans:`No, Sara! It slows down a little, but it keeps beating day and night — even while we sleep.`,
  q:[[`What does the blood carry to every part of the body?`,[`Oxygen and food`,`Only water`,`Sand`],0],[`About how big is your heart?`,[`The size of your fist`,`The size of a football`,`The size of a pea`],0]]},
 {b:`🧊 → 💧 → ☁`,l:[`Everything around us is matter. It can be solid, like ice; liquid, like water; or a gas, like vapour.`,`When ice warms up above 0 °C, it melts into water. When water is heated to 100 °C, it boils and becomes vapour.`],
  who:['stuA',`Lina`,`So ice is a different thing from water?`],ans:`It's the very same water, Lina — only cold enough to become solid.`,
  q:[[`Water vapour is a...`,[`gas`,`solid`,`liquid`],0],[`At what temperature does ice start to melt?`,[`0 °C`,`50 °C`,`100 °C`],0]]},
 {b:`100 °C ?`,l:[`Heat and pressure. At sea level, water boils at 100 °C.`,`High on a mountain, the air presses less on the water, so it boils at a lower temperature — that's why cooking takes longer up there.`],
  who:['karim',`Karim`,`So on a mountain the water is hotter?`],ans:`The opposite, Karim: it boils sooner, below 100 °C — so it's less hot when it boils.`,
  q:[[`On a high mountain, water boils...`,[`below 100 °C`,`above 100 °C`,`at exactly 100 °C`],0]]},
];
async function sciLesson(n){const T_=`Ms. Salma`;const s=SCI[n%SCI.length];await board(s.b);
 await say(n>=SCI.length?`Science review! Let's see what you remember.`:`Science day! Listen carefully.`,T_);
 for(const l of s.l)await say(l,T_);await classSay(s.who[0],s.who[1],s.who[2]);await say(s.ans,T_);
 for(const [q,o,c] of s.q){const sh=shuffle(o.slice());await quiz(q,sh,sh.indexOf(o[c]),null,`Think about what we just learned.`,T_)}
 await say(`Science is reading the book of Allah's creation. Well done!`,T_)}
