/* src/lessons/school-reading.js
   School: reading texts and comprehension questions.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- READING: full texts, then questions ---------- */
const READS=[
 {t:`The Storks of the Old Wall`,x:`Every spring, a pair of white storks comes back to the old city wall of our town. They fly all the way from Africa, south of the great desert. Their nest is huge, made of sticks and mud, high on top of a tower.

Lina's grandfather says that storks have nested on that wall for as long as he can remember. "Nobody ever disturbs them," he says. "In our town, people say the storks bring blessing."

In May, three small heads appear above the nest. The parents fly to the fields again and again to bring food for their chicks. By the end of summer, the young storks are strong enough to fly. One morning in August, the whole family is gone — until next spring.`,
  q:[[`Where do the storks build their nest?`,[`On top of a tower of the old wall`,`In the school garden`,`In a tree by the river`],0],[`What is the nest made of?`,[`Sticks and mud`,`Stones and sand`,`Paper and string`],0],[`Why do the parents fly to the fields again and again?`,[`To bring food for their chicks`,`To play with other birds`,`Because they are lost`],0]]},
 {t:`Grandmother's Bread`,x:`Every Friday morning, Grandmother bakes bread in the clay oven behind the house. The smell fills the whole street.

Today she baked seven round loaves. "Count them, Hamza," she said. "Four are for us. One is for Aunt Khadija, who is ill. One is for the neighbours with the new baby. And one is for the man who sweeps our street."

Hamza was surprised. "But Grandmother, then we only keep four!"

Grandmother smiled. "The Prophet, peace be upon him, said that food for two is enough for three. When we share, our bread is never less — it is blessed."

Hamza carried the warm loaves to each house. The street sweeper smiled so widely that Hamza smiled all the way home.`,
  q:[[`How many loaves did Grandmother bake?`,[`Seven`,`Four`,`Ten`],0],[`Who was one of the loaves for?`,[`Aunt Khadija, who is ill`,`The baker`,`The teacher`],0],[`What is the main lesson of the text?`,[`Sharing brings blessing`,`Bread is hard to bake`,`Friday is a day of rest`],0]]},
 {t:`Al-Khwarizmi and the House of Wisdom`,x:`More than a thousand years ago, Baghdad had a famous place of learning called Bayt al-Hikma, the House of Wisdom. Scholars from many lands worked there. They translated books, studied the stars and solved problems of mathematics.

One of these scholars was Muhammad ibn Musa al-Khwarizmi. He wrote a book that showed, step by step, how to solve equations. The title of his book contained the word "al-jabr" — and that word gave its name to algebra.

His name also travelled across the world. In Latin it became "algorismus", and today we say "algorithm": a list of clear steps to solve a problem. Every computer, phone and game works with algorithms — even this one!`,
  q:[[`In which city was the House of Wisdom?`,[`Baghdad`,`Fès`,`Cairo`],0],[`Which word comes from the title of al-Khwarizmi's book?`,[`Algebra`,`Geography`,`Astronomy`],0],[`What is an algorithm?`,[`A list of clear steps to solve a problem`,`A kind of star`,`A very old book`],0]]},
 {t:`Fatima al-Fihri`,x:`Fatima al-Fihri was a young woman who lived in Fès more than a thousand years ago. Her family had come from Kairouan, in today's Tunisia. When her father died, Fatima and her sister inherited his money.

Fatima wanted to use her inheritance for something that would help people for a very long time. In the year 859, she began building a mosque: al-Qarawiyyin. People say that she fasted every day while it was being built.

The mosque became a place of learning. Students came from near and far to study the Qur'an, law, medicine, astronomy and mathematics. Al-Qarawiyyin is still open today, and it is often called one of the oldest universities in the world.`,
  q:[[`In which city did Fatima al-Fihri build al-Qarawiyyin?`,[`Fès`,`Marrakesh`,`Tangier`],0],[`Where did the money for the mosque come from?`,[`Her inheritance`,`The king`,`A competition`],0],[`Why is al-Qarawiyyin famous today?`,[`It is one of the oldest universities in the world`,`It is the biggest stadium`,`It is a famous market`],0]]},
 {t:`The Lost Wallet`,x:`On his way back from the market, Youssef saw something brown in the grass. It was a wallet. Inside there was money — a lot of money — and a card with a name: Mr. Benali.

Youssef could have bought a new football, a bike, maybe even a phone. For a moment he imagined it. Then he thought: "How would I feel if I lost my money? And Allah sees me, even if nobody else does."

He went to the shop of Mr. Benali's street and asked for him. The old man was very worried — the money was for his daughter's medicine. When he saw the wallet, his eyes filled with tears. "May Allah bless you, my son," he said.

That evening, Youssef had no new football. But his heart felt lighter than ever.`,
  q:[[`What did Youssef find in the grass?`,[`A wallet`,`A football`,`A phone`],0],[`What was the money for?`,[`His daughter's medicine`,`A new car`,`A holiday`],0],[`Why did Youssef return the wallet?`,[`Because he was honest and knew Allah sees him`,`Because the wallet was empty`,`Because his teacher told him to`],0]]},
 {t:`Ibn Battuta, the Traveller from Tangier`,x:`Ibn Battuta was born in Tangier in 1304. When he was twenty-one years old, he left his family to go on Hajj to Makkah. He travelled alone at first, on a donkey and on foot.

But after the Hajj, he did not go home. He wanted to see the world. For almost thirty years he travelled: across Arabia, to Persia, along the coast of East Africa, to India, and even as far as China. He crossed deserts and seas, met kings and scholars, and was sometimes in great danger.

When he finally came back to Morocco, the sultan asked him to tell his story. His travels were written down in a famous book called the Rihla, "the Journey". People still read it today.`,
  q:[[`In which city was Ibn Battuta born?`,[`Tangier`,`Baghdad`,`Makkah`],0],[`Why did he first leave home?`,[`To go on Hajj`,`To become a sailor`,`To find gold`],0],[`What is the Rihla?`,[`The book that tells his travels`,`The name of his ship`,`A city in China`],0]]},
];
async function readPanel(title,text){if(window.__TEST){tr(title);tr(text);return}
 await new Promise(res=>{pan.innerHTML=`<h2>${esc(tr(title))}</h2><div style="white-space:pre-wrap;line-height:1.5;font-size:13px">${esc(tr(text))}</div><button class="x" id="rd" style="position:static;margin-top:10px">${esc(tr('I have finished reading (A)'))}</button>`;pan.hidden=false;pan.scrollTop=0;
  const done=()=>{pan.hidden=true;res()};$('#rd').onclick=()=>{if(keyWait){const w=keyWait;keyWait=null;w('a')}};
  (async()=>{for(;;){const k=await waitKey();if(k==='a'||k==='b'){done();return}if(k==='down')pan.scrollTop+=40;if(k==='up')pan.scrollTop-=40}})()})}
async function readLesson(n){const T_=`Ms. Salma`;const r=READS[n%READS.length];
 await board(r.t);if(n>=READS.length)await say(`Let's read this text again — reading twice helps us understand better.`,T_);
 await say(`Reading day! Read the text carefully. Afterwards, I'll ask you some questions.`,T_);await readPanel(r.t,r.x);
 for(let i=0;i<r.q.length;i++){const [q,o,c]=r.q[i];const sh=shuffle(o.slice());await quiz(q,sh,sh.indexOf(o[c]),null,`Look back at the text — the answer is there.`,T_)}
 await say(`Very good reading! A good reader asks: who, what, where, when and why?`,T_)}
