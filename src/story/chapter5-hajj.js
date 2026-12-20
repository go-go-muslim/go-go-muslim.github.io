/* src/story/chapter5-hajj.js
   Chapter 5: Hajj.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CHAPTER 5 ---------- */
async function hajjStart(){const f=G.f;
 await say(`Hamza, you are healthy, you have the money, and the road is safe. Allah says Hajj is a duty upon whoever is able to find a way. (3:97)`,`Dad`);
 await say(`And... I have always dreamed of seeing the Kaaba. Would you take me with you?`,`Mom`);
 await quiz(`What do you answer?`,[`"Mama, it's expensive... maybe later."`,`"Of course, Mama. It would be an honour."`],1,`Mom cries with joy.`,`Hamza sees the tears in her eyes... Being good to parents is among the deeds most beloved to Allah. (Bukhari 527)`,`Mom`);
 emote('mom','heart',2500);await say(`Make every effort, then rely on Allah: "Tie your camel, and trust." (Tirmidhi 2517)`,`Dad`);await giveCard('tawakkul');f.hajjGo=1;
 await story([`Dhul-Hijjah. Hamza and his mother fly to the Hijaz.`,`At the miqat — the boundary — Hamza bathes, wears the two white sheets of ihram, and makes his intention.`]);
 await quiz(`In the state of ihram, which of these is NOT allowed?`,[`Making du'a`,`Wearing perfume`,`Drinking water`],1,`Right. In ihram: no perfume, no cutting hair or nails, no hunting — everyone equal, in white.`,`That one is fine! Think about what is forbidden in ihram: perfume, cutting hair or nails, hunting...`);
 await story([`Labbayk Allahumma labbayk. Labbayka la sharika laka labbayk. Innal-hamda wan-ni'mata laka wal-mulk, la sharika lak.`,`"Here I am, O Allah, here I am. You have no partner. All praise, blessings and sovereignty are Yours. You have no partner."`]);
 G.ch=5;await go('haram',10,16,'up');await chapter(5,'الحج','Hajj','The Pilgrimage')}
MAPS.haram.onEnter=async()=>{if(G.f.haramIntro)return;G.f.haramIntro=1;await say(`Al-Masjid al-Haram. The Kaaba stands in front of you. Hamza's eyes fill with tears.`);await say(`Talk to the guide to learn how to perform tawaf.`)};
const TW={on:false,cum:0,laps:0,last:0,warned:false};
async function guideTalk(){const f=G.f;
 if(G.map==='haram'){if(!f.tawaf){await say(`Welcome, pilgrim! Tawaf: walk around the Kaaba seven times. Start from the green line — it's in line with the Black Stone corner — and keep the Kaaba on your LEFT.`,`Guide`);if(TW.on)await say(`You've done ${TW.laps} of 7 rounds.`,`Guide`);return}
  if(!f.sai){await say(`MashaAllah! Now the sa'i: take the exit on the right side to Safa and Marwa.`,`Guide`);return}}
 if(G.map==='masa'){await say(`Start at Safa (the top), finish at Marwa (the bottom): seven trips. Safa to Marwa counts as one, Marwa back to Safa as another.`,`Guide`);return}
 if(G.map==='arafah'&&!f.arafah)return arafahDua();
 if(G.map==='mina'&&!f.jamarat){await say(`Today, the 10th, we stone only Jamrat al-'Aqaba — the biggest one, on the right — with seven pebbles, saying "Allahu akbar" with each.`,`Guide`);return}
 await say(`May Allah accept your Hajj!`,`Guide`)}
async function momHajjTalk(){await say(pick([`SubhanAllah, Hamza... I'm really here. Thank you, my son.`,`Make du'a for your father and Grandpa. And for Maryam!`,`Allah hears us, Hamza. As-Sami'.`]),`Mom`)}
MAPS.haram.onStep=(x,y)=>{const f=G.f;if(f.tawaf)return false;
 if(!TW.on){if(tileAt(x,y)==='g'){TW.on=true;TW.cum=0;TW.laps=0;TW.last=Math.atan2(y-8,x-10);hud(`Tawaf 0/7`);toast('Tawaf started — Kaaba on your left!')}return false}
 const a=Math.atan2(y-8,x-10);let d=a-TW.last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;TW.last=a;TW.cum+=d;
 if(TW.cum>Math.PI*0.9&&!TW.warned){TW.warned=true;TW.cum=0;G.mistakes++;run(async()=>{sfx('no');await say(`Wait, brother! Tawaf goes counter-clockwise — keep the Kaaba on your LEFT. Let's start this round again.`,`Guide`)});return true}
 if(TW.cum<=-2*Math.PI*(TW.laps+1)){TW.laps++;sfx('ok');hud(`Tawaf ${TW.laps}/7`);if(TW.laps>=7){f.tawaf=1;hud(null);run(async()=>{await say(`Seven rounds! Allahu akbar! Hamza prays two rak'ahs behind Maqam Ibrahim and drinks Zamzam water.`);await say(`Next: the sa'i between Safa and Marwa — the exit on the right side.`)});return true}toast(`Round ${TW.laps} complete — Allahu akbar!`)}
 return false};
function hud(t){const h=$('#hud');if(!t){h.hidden=true;return}h.textContent=tr(t);h.hidden=false}
COND.sai=async()=>{if(!G.f.tawaf){await say(`Finish your tawaf first. (7 rounds around the Kaaba.)`);return false}return true};
const SAI={started:false,at:null,legs:0,green:false};
MAPS.masa.onEnter=async()=>{if(G.f.saiIntro)return;G.f.saiIntro=1;await say(`Safa and Marwa. Here Hajar, the wife of Ibrahim, ran seven times between the two hills searching for water for baby Isma'il — until Zamzam gushed out. (Bukhari 3364)`);await say(`Walk from Safa (top) to Marwa (bottom) and back: seven trips in total.`)};
MAPS.masa.onStep=(x,y)=>{const f=G.f;if(f.sai)return false;
 if(y>=11&&y<=14&&!SAI.green){SAI.green=true;toast('Between the green lights, men jog lightly',2200)}
 if(y<=2){if(!SAI.started){SAI.started=true;SAI.at='safa';hud('Sa\'i 0/7');run(async()=>{await say(`Hamza climbs Safa, faces the Kaaba, raises his hands and makes du'a. "Indeed, Safa and Marwa are among the symbols of Allah." (2:158)`)});return true}
  if(SAI.at==='marwa'){SAI.at='safa';SAI.legs++;sfx('ok');hud(`Sa'i ${SAI.legs}/7`);toast(`Trip ${SAI.legs} done`)}}
 if(y>=23){if(!SAI.started){G.mistakes++;run(async()=>{sfx('no');await say(`This is Marwa! The sa'i begins at Safa, as the Prophet ﷺ began with what Allah began with. Go back up to Safa first.`,`Guide`)});return true}
  if(SAI.at==='safa'){SAI.at='marwa';SAI.legs++;sfx('ok');hud(`Sa'i ${SAI.legs}/7`);
   if(SAI.legs>=7){f.sai=1;hud(null);run(async()=>{await say(`Seven trips, ending at Marwa. Sa'i complete!`);await story([`8th of Dhul-Hijjah: the pilgrims go to Mina.`,`9th of Dhul-Hijjah: the Day of Arafah — the heart of Hajj.`]);await go('arafah',9,10,'up')});return true}toast(`Trip ${SAI.legs} done`)}}
 return false};
MAPS.arafah.onEnter=async()=>{if(G.f.arafIntro)return;G.f.arafIntro=1;await say(`The Day of Arafah. Millions of pilgrims in white — rich and poor, from every land — all equal before Allah.`);await say(`The Prophet ﷺ said: "Hajj is Arafah." (Tirmidhi 889) Talk to the guide.`)};
async function arafahDua(){const f=G.f;
 await say(`Stand, raise your hands, and make du'a until sunset. This is the best day of the year.`,`Guide`);
 await ask(`What does Hamza ask Allah for?`,[`Forgiveness for me and my parents.`,`Guidance for my friends and neighbours — Karim, Adam, Mr. Joseph...`,`All of these — and good for the whole Ummah.`]);
 await say(`Hamza raises his hands as the sun goes down... tears roll down his cheeks. Beside him, his mother whispers the same du'a.`);
 await say(`Allah hears us, Hamza. Do you remember? As-Sami'.`,`Mom`);
 f.arafah=1;await story([`After sunset, the pilgrims move to Muzdalifah. They pray Maghrib and Isha together, sleep under the stars and collect small pebbles.`,`The 10th of Dhul-Hijjah — the day of Eid al-Adha. On to Mina!`]);
 await go('mina',9,10,'up')}
async function jamraTalk(i){const f=G.f;
 if(f.jamarat){await say(`A jamrah. In the days of Tashriq, pilgrims stone all three.`);return}
 if(i<2){sfx('no');G.mistakes++;await say(`Not today! On the 10th, only Jamrat al-'Aqaba — the biggest one. The small and middle ones come on the following days.`,`Guide`);await toast('A mistake — and a lesson learned');return}
 await quiz(`Jamrat al-'Aqaba. How many pebbles?`,[`3`,`7`,`70`],1,null,`Seven pebbles, one at a time, saying "Allahu akbar".`,`Guide`);
 hideDlg();G.dir='up';for(let p=0;p<7;p++){const [x,y]=mePix();await throwArc('pebble',[x+8,y+6],[14*16+8,4*16+5+rint(-3,3)],330,12);sfx('bump');puff(14*16+8,4*16+10,5,['#d9c39a','#efe0bf'],.03,0,400);toast(`Allahu akbar! (${p+1}/7)`,700);await sleep(160)}
 await say(`Seven pebbles, seven times "Allahu akbar". It recalls how Ibrahim rejected the whispers of Shaytan.`);f.jamarat=1;
 await story([`Then the sacrifice — the meat is shared with the poor, as Muslims all over the world sacrifice for Eid al-Adha.`,`Hamza shaves his head. His mother trims a fingertip's length of her hair.`,`Back in Makkah: Tawaf al-Ifadah. Then the days of Tashriq in Mina, stoning all three jamarat.`,`Finally, the farewell tawaf. Hamza looks at the Kaaba one last time...`]);
 f.shaved=1;await giveCard('hajj');await ending()}
async function ending(){
 await story([`The Prophet ﷺ said: "An accepted Hajj has no reward except Paradise." (Bukhari 1773)`,`Hamza returns to Nour Village. The five pillars now stand in his life: Shahada, Salat, Zakat, Sawm and Hajj.`,`But faith has more than seventy branches — and a believer's journey lasts a lifetime.`,`Cards: ${G.cards.length}/${CARD_ORDER.length} · Names of Allah: ${G.names.length}/${NAME_ORDER.length} · Lessons learned from mistakes: ${G.mistakes}`]);
 await chapter(0,'الحمد لله','Thank you for playing','You can keep exploring and complete your album.');
 G.ch=6;await go('home',6,6,'up');await say(`Welcome home, Hajj Hamza! Your grandfather has been telling everyone.`,`Dad`)}
