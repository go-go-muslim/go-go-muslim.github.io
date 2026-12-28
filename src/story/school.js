/* src/story/school.js
   School, neighbours and friends.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- SIDE: SCHOOL, NEIGHBOURS, FRIENDS ---------- */
/* ---------- SCHOOL: progressive lessons, one per visit, never repeated ---------- */
const T_=`Ms. Salma`;
async function board(t){SCH.board=t;await sleep(250)}
async function classSay(id,name,t){if(npcs.find(n=>n.id===id)){emote(id,'!',1200);anim(id,'hop',500)}await say(t,name)}
async function teacherTalk(){const T_=`Ms. Salma`;
 if(kid()){const sub=todaySubject();
  if(G.f.lessonDay!==G.day){const L={math:`Today is mathematics day!`,read:`Today is reading day!`,sci:`Today is science day!`}[sub];
   await say(RAW(tr(L)+' '+tr(`Take your seat, Hamza.`)),T_);
   await fadeOut();G.x=6;G.y=7;P.fx=6;P.fy=7;P.t=1;G.dir='up';P.moving=false;P.sit='up';refreshNpcs(true);await fadeIn();
   const key=sub+'N',n=G.f[key]||0;if(sub==='math')await mathLesson(n);else if(sub==='read')await readLesson(n);else await sciLesson(n);
   G.f[key]=n+1;G.f.lessonDay=G.day;G.f.ilmDay=G.day;imanAdd(1,`seeking knowledge`);
   if(!has('ilm')){await say(`"Seeking knowledge is an obligation on every Muslim." (Ibn Majah 224) And the very first word revealed in the Qur'an was "Read!" (96:1)`,T_);await giveCard('ilm')}
   await say(`That's all for today. Class dismissed!`,T_);await fadeOut();SCH.board=null;P.sit=0;await fadeIn();return}
  const nx=SUBJ[(G.day)%3];await say(fmt(`We've had our lesson today. Sleep well tonight — tomorrow is {s} day!`,{s:tr(SUBJ_N[nx])}),T_);return}
 await say(pick([`Ibn Sina, al-Khwarizmi, Fatima al-Fihri... knowledge is part of our heritage!`,`Keep reading, Hamza. Every day.`,`"Read! In the name of your Lord who created." (96:1)`]),T_)}
async function readerTalk(){await say(pick([`(The old man looks up from his mushaf and smiles.) I have read the Qur'an every day for sixty years, and each time I find something new.`,`The Prophet ﷺ said: "The best of you are those who learn the Qur'an and teach it." (Bukhari 5027)`,`Sit with the Qur'an a little every day, my son. A little that lasts is better than a lot that stops.`]),`Old Hajj Abdallah`)}
async function omarTalk(){await say(`Hamza! Play football with us! Kick it!`,`Omar`);
 const a=await ask(`Kick the ball?`,[`Kick!`,`Maybe later`]);if(a)return;
 hideDlg();const [bx,by]=mePix();sfx('sel');await throwArc('ball',[bx+8,by+12],[WIN_X,WIN_Y],760,30);
 sfx('crash');shake(500,2);flash('#ffffff',100);G.f.window=1;applyDyn();puff(WIN_X,WIN_Y+2,18,['#cfefff','#a8daf5','#ffffff','#6b4a2e'],.07,.0004,800,1);
 emote('omar','!',1600);emote('me','sweat',3000);await sleep(800);
 G.f._jout=1;refreshNpcs(true);sfx('door');emote('josephOut','anger',9000);anim('josephOut','shake',9000);await walkNpc('josephOut','d',300);
 await say(`MY WINDOW!!! WHO DID THIS?!`,`Mr. Joseph`);hideDlg();
 faceNpc('josephOut','left');await sleep(420);faceNpc('josephOut','right');await sleep(420);faceNpc('josephOut','down');
 await say(`When I find out who did this...! Hmph!`,`Mr. Joseph`);hideDlg();
 await walkNpc('josephOut','u',300);G.f._jout=0;refreshNpcs(true);sfx('door');
 emote('omar','sweat',2000);await say(`RUN!!!`,`Omar`);hideDlg();faceNpc('omar','right');await walkNpc('omar','rrr',110);
 await quiz(`What does Hamza do?`,[`Run away and hide.`,`Say it was Omar who kicked it.`,`Go and tell Mr. Joseph the truth.`],2,null,[`Hamza hides behind a tree... his heart pounds. Running doesn't erase what happened — and Allah saw everything.`,`Blame Omar? That's a lie AND unfair. "Truthfulness leads to goodness." (Bukhari 6094)`,``]);
 G.f.window=1;await say(`(Mr. Joseph's house is next to yours, on the north side of the main road.)`)}
async function josephTalk(){const f=G.f;
 if(f.window&&!has('sidq')){emote('joseph','anger',3200);anim('joseph','shake',1500);await say(`Oh! My window... was it you, Hamza?`,`Mr. Joseph`);
  await quiz(`What do you say?`,[`"Yes, it was me. I'm really sorry — I'll help pay for it."`,`"A strange cat did it."`],0,null,`Mr. Joseph raises an eyebrow... Tell the truth, Hamza.`);
  emote('joseph','...',1600);await sleep(900);emote('joseph','note',2500);await say(`Hmph. Most kids run away. You came to me — that takes courage. Your parents raised you well. Help me fix it on Saturday and we're even.`,`Mr. Joseph`);
  await giveCard('sidq');return}
 if(f.plate&&!has('jar')){emote('joseph','heart',2500);await say(`Hamza! What a smell... harira? For me? Thank you, and thank your mother.`,`Mr. Joseph`);
  await quiz(`"Tell me, why do you fast all day?"`,[`"To lose weight."`,`"To grow closer to Allah, learn patience, and feel what hungry people feel."`],1,null,`Mr. Joseph laughs: "Then I'd join you!" Hamza explains the real reason...`,`Mr. Joseph`);
  await say(`Beautiful. You know, ever since you told me the truth about my window, I've trusted your family. Go, go — you'll be late for iftar!`,`Mr. Joseph`);
  await giveCard('jar');return}
 await say(pick([`My wife and I have lived here forty years. Good neighbours are a treasure.`,`Your father fixed my roof last winter. Didn't take a penny.`,`Tell your mother her mint tea is the best in the village.`]),`Mr. Joseph`)}
async function adamTalk(){const f=G.f;
 if(!f.adamTalk){await say(`Hey Hamza. You know I became Muslim last year... My parents are Christian. So now I don't eat with them, I barely talk to them. That's right, isn't it?`,`Adam`);
  await quiz(`What do you tell Adam?`,[`"Yes, keep your distance from them."`,`"No! Allah commands you to be kind to them, even if they aren't Muslim."`],1,null,`Hamza stops himself. That's not what Allah teaches about parents. Think again.`);
  await say(`Allah says: "If they push you to associate others with Me, do not obey them — but keep their company in this world with kindness." (31:15)`,`Hamza`);
  await say(`When Asma bint Abi Bakr's mother — who wasn't Muslim — came to visit, the Prophet ﷺ told her: "Yes, keep good relations with your mother." (Bukhari 2620)`,`Hamza`);
  await say(`And Allah does not forbid us from being good and just to those who don't fight us because of religion. (60:8)`,`Hamza`);
  emote('adam','...',1800);await sleep(600);await say(`Wow... I've been so cold to them. Will you come with me while I apologize?`,`Adam`);
  f.adamTalk=1;await fadeOut();refreshNpcs(true);await fadeIn();await say(`Adam runs into his house. (His door is right behind where he stood.)`);return}
 if(!has('khuluq')){emote('adamMom','heart',3000);emote('adam','heart',3000);await say(`Adam hugs his mother, then starts setting the table for dinner.`);
  await say(`He's been so distant this year... and now he's back. What did you tell him, young man?`,`Adam's mother`);
  await say(`Only what Islam teaches: to honour our parents, whatever happens.`,`Hamza`);
  await say(`Then someday I'd like to learn more about this Islam of yours.`,`Adam's father`);
  await giveCard('khuluq');return}
 await say(pick([`My mom made Christmas cookies and Eid cookies this year. Best of both!`,`My dad asked to read the Qur'an in English. I gave him mine.`,`Thanks for that day, Hamza. Really.`]),`Adam`)}
async function adamMomTalk(){await say(has('khuluq')?`Our son is kinder than ever. Thank you for being his friend.`:`Hello, dear. Adam is just over there.`,`Adam's mother`)}
async function adamDadTalk(){await say(has('khuluq')?`Respect goes both ways. Come for dinner anytime, Hamza.`:`Welcome, Hamza.`,`Adam's father`)}
COND.adamDoor=async()=>{const f=G.f;
 if(!f.adamTalk&&!has('khuluq')){await say(`Knock knock... Nobody answers. Adam's family must be out.`);return false}
 if(!has('haya')){await quiz(`You're at Adam's front door.`,[`Just walk in — Adam's my friend.`,`Knock, say salam, and wait for permission.`],1,null,`"Do not enter houses other than your own until you ask permission and greet those inside." (24:27) Knock up to three times; if there's no answer, go back. (Bukhari 6245)`);
  sfx('door');await say(`Knock, knock... "Assalamu alaykum!" — "Come in, dear!"`);await giveCard('haya')}
 return true};
async function dogTalk(){if(!has('rahma')){await say(`A dog pants by the dry trough, licking the mud because of thirst.`);
  await quiz(`What do you do?`,[`Throw a stone to chase it away.`,`Ignore it.`,`Pull water from the well and give it a drink.`],2,null,[`No! Cruelty to animals is a sin. A woman was punished for locking up a cat without food. (Bukhari 3318)`,`Its tired eyes follow you... you can help.`,``]);
  hideDlg();for(let i=0;i<4;i++){throwArc('water',[10*16+8,3*16+4],[11*16+5,3*16+11],360,10);await sleep(170)}await sleep(300);anim('dog','wag',3000);emote('dog','heart',3000);await say(`The dog drinks and drinks, then wags its tail at you.`);
  await say(`The Prophet ﷺ told of a man who gave water to a thirsty dog; Allah thanked him and forgave him. "There is a reward for kindness to every living being." (Bukhari 2363)`);
  await giveCard('rahma');return}
 await say(`Woof! The dog follows you a few steps, wagging its tail.`)}
async function rockTalk(i){if(G.f['rock'+i]){await say(`Hamza moved this rock off the path. Now nobody will trip.`);return}const a=await ask(`A heavy rock with thorny branches lies on the path. Someone could trip.`,[`Move it out of the way`,`Walk around it`]);
 if(a===1){await say(`Hamza steps around it. Others might trip on it, though...`);return}
 hideDlg();sfx('bump');{const [x,y]=npcPix('rock'+i);puff(x+8,y+13,10,['#d9c9a0','#a5835f','#efe4c8'],.04,.0002,600,2)}shake(250,1);await walkNpc('rock'+i,ROCKS[i][2],420);G.f['rock'+i]=1;refreshNpcs(true);const n=[0,1,2].filter(k=>G.f['rock'+k]).length;await say(`Hamza pushes the rock aside. (${n}/3 obstacles cleared)`);
 if(n===3&&!has('adha')){await say(`The Prophet ﷺ said a man moved a thorny branch out of people's way, and Allah thanked him and forgave him. (Bukhari 652)`);await giveCard('adha')}}
