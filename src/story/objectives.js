/* src/story/objectives.js
   Journal objectives per chapter.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- OBJECTIVES ---------- */
function objectives(){const f=G.f,o=[];
 switch(G.ch){
 case 0:o.push(G.f.wake?'Mom is calling you: go to the kitchen.':'Talk to your family.');break;
 case 1:{if(!f.stars)o.push('Climb Lookout Hill (north of the village) and meet Grandpa.');else if(!f.creator)o.push('Find Karim near the school — he has a big question.');else if(!f.dream)o.push('Go home and sleep in your bed.');
  const left=CH1N.filter(n=>!knows(n)).length;if(f.stars&&left)o.push(`Discover the Names of Allah around the village (${7-left}/7). Look for ✦ sparkles: animals, family, tiny things...`);
  if(f.dream&&!has('nasiha'))o.push('Guard your tawhid: follow the story of the market, the forest and the darih (see Side deeds).');
  if(ch1Ready())o.push('Go to the mosque and talk to Imam Yusuf.');break}
 case 2:if(!has('taharah'))o.push('Learn wudu with Uncle Bilal at the fountain inside the mosque.');else if(!has('salat'))o.push("Answer Imam Yusuf's questions about the five prayers.");else if(!has('khushu'))o.push('Check on Anas at the back of the mosque.');else if(!f.drissDied)o.push('Go back out to the village.');else if(!f.janazaPrayed)o.push('Go to the mosque for the janaza prayer.');else o.push('Comfort Lalla Fatima in the house of Ammi Driss.');break;
 case 3:if(!f.hilal)o.push('Help Grandpa sight the new crescent on Lookout Hill.');else if(!f.suhoor)o.push('Go home: Mom is waking everyone for suhoor.');else{if(!has('ikhlas'))o.push('A hot afternoon... pass by the village well.');if(!f.forgot)o.push('Check on Anas near the mosque.');if(!has('sabr'))o.push('Karim is wandering the village, hungry and grumpy.');
  if(has('ikhlas')&&has('sabr')&&f.forgot){if(!f.plate&&!has('jar'))o.push('Maghrib is near: talk to Mom.');else if(!has('jar'))o.push('Bring the plate to Mr. Joseph next door.');else if(!f.iftar)o.push('Go home for iftar.');else if(!f.fitr)o.push('Talk to Dad about zakat al-fitr.');else o.push('Go to the musalla (south-east of the village) for the Eid prayer.')}}break;
 case 4:if(!f.zmoney)o.push('Talk to Dad about your savings.');else{if(!f.zsheep)o.push("Visit Yassine and his flock on Fields Road (east).");if(!f.zcorn)o.push("Visit Ilyas in his cornfield on Fields Road.");if(f.zsheep&&f.zcorn&&!has('zakat'))o.push('Ask Imam Yusuf who may receive zakat.');if(has('zakat'))o.push('Talk to Dad at home.')}break;
 case 5:if(!f.tawaf)o.push('Talk to the guide, then perform tawaf: 7 rounds, counter-clockwise, starting from the green line.');else if(!f.sai)o.push('Take the exit on the right to Safa and Marwa, and walk 7 trips starting at Safa.');else if(!f.arafah)o.push('Stand on Arafah and make du\'a (talk to the guide).');else o.push("Stone Jamrat al-'Aqaba in Mina.");break;
 case 6:o.push('You completed the five pillars! Keep collecting branches of faith and fighting whispers in the tall grass.');}
 return o}
function sideQuests(){const f=G.f,s=[];if(G.ch<1||G.ch===5)return s;
 if(kid()&&!has('birr'))s.push('Mom might need a hand at home.');
 if(kid()&&G.ch<=2&&!has('sidq'))s.push("Kids are playing football near Mr. Joseph's house.");
 if(kid()&&!has('ilm'))s.push('Ms. Salma at school has a quiz for you.');
 if(!f.drissDied&&!has('tabassum'))s.push('Ammi Driss sits by his bench, east of the village.');
 if(!has('adha'))s.push('Something blocks the path on Fields Road.');
 if(!has('rahma'))s.push('A thirsty animal waits by the well on Fields Road.');
 if(G.ch>=2&&!has('khuluq'))s.push('Adam looks troubled, in front of his house.');
 if(G.ch>=4&&!has('sadaqa'))s.push('Lalla Fatima lives alone now.');
 if(kid()&&G.ch>=2&&!has('shajaa'))s.push('Yassine on Fields Road looks worried about his flock.');
 if(kid()&&G.ch>=1&&!has('ihsan'))s.push('Ilyas has a problem near his cornfield.');
 if(kid()&&G.ch>=2&&G.ch<=3&&!has('nasr'))s.push('A little boy is being bullied south of the main road, near the musalla.');
 if(G.cards.length)s.push('Whispers (vices) hide in tall grass — battle them with your cards to grow your Iman level. Du\'a works best together with action, and dates and water restore your strength.');
 return s}
