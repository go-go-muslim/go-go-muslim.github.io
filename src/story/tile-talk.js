/* src/story/tile-talk.js
   Talking to tiles (bed, desk, well, signs...).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- TILE TALK ---------- */
Object.assign(TILE_TALK,{
 S:async()=>say(`The fountain sparkles in the sun. Children dip their hands in the cool water.`),
 b:async()=>say(`A wooden bench in the shade. A nice place to rest.`),
 e:bedTalk,l:bedTalk,
 h:async()=>{await heal(G.ch>=2?`Hamza prays two rak'ahs and makes dhikr in front of the mihrab. His Nur is restored.`:`The mihrab shows the direction of the Kaaba. Hamza sits quietly. Nur restored.`)},
 j:async()=>say(`The minbar. On Fridays, the Imam gives the khutbah from here.`),
 u:async()=>{G.bag.water=2;await say(`The wudu fountain. Cool water flows from the taps. Hamza fills his bottle.`)},
 '~':async()=>say(`The water is calm and clear. Little fish dart away.`),
 L:async()=>say(pick([`Books: Riyad as-Salihin, a tafsir, a big atlas, and a comic about Ibn Battuta.`,`A shelf full of books. One is called "The Muqaddimah" by Ibn Khaldun.`,`Neatly stacked shoes and books.`])),
 a:async()=>say(`Written in chalk: "Read! In the name of your Lord who created." (96:1)`),
 n:async()=>say(`The kitchen smells of mint tea and fresh bread.`),
 t:async()=>say(`A low round table, ready for the family meal.`),
 K:async()=>say(`The Kaaba — the House of Allah, the qibla of every Muslim. We don't worship its stones: we worship "the Lord of this House." (106:3)`),
 C:async()=>say(`Tall corn, golden and nearly ready for harvest.`),
 N:async()=>say(`A white tent. Pilgrims rest inside, reading Qur'an.`),
 W:async()=>say(`A window. Someone is cooking inside — it smells delicious.`),
 o:async()=>say(`Sunlight comes through the window.`),
 X:async()=>say(`Rocky ground, warm from the sun.`)
});
