/* src/features/daily-people.js
   Livelier people and family life, by the game clock.
   - Walkers follow routes in the village; children play around the fountain; the souk shoppers roam.
     (core/effects.js: people now wander up to 2 tiles and more often; def.route makes them walk a route.)
   - Dad's day: the mosque at every prayer time; the souk in the morning, then the village; lunch at home;
     the fields with Ilyas in the afternoon; the village square before Maghrib; home in the evening.
   - Mom's chores: up to three a day, each rewarded (17:23–24, al-Bukhari 676, 5971).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- walking a route (used by core/effects.js for people with def.route) ---------- */
function routeStep(n,dt){n.wt=(n.wt==null?Math.random():n.wt)-dt/1000;if(n.wt>0)return;n.wt=.12+Math.random()*.3;
 const rt=typeof n.def.route==='function'?n.def.route():n.def.route;if(!rt||!rt.length)return;n.ri=n.ri||0;
 const [tx,ty]=rt[n.ri%rt.length];if(n.x===tx&&n.y===ty){n.ri++;n.stuck=0;n.wt=1+Math.random()*2.5;return}
 const dx=Math.sign(tx-n.x),dy=Math.sign(ty-n.y),opts=[];
 if(Math.abs(tx-n.x)>=Math.abs(ty-n.y)){if(dx)opts.push([dx,0]);if(dy)opts.push([0,dy])}else{if(dy)opts.push([0,dy]);if(dx)opts.push([dx,0])}
 if((n.stuck||0)>2)opts.push(...[[1,0],[-1,0],[0,1],[0,-1]].sort(()=>Math.random()-.5));
 for(const [ox,oy] of opts){const nx=n.x+ox,ny=n.y+oy;if(isFree(nx,ny)&&!noWander(nx,ny)){n.dir=ox>0?'right':ox<0?'left':oy>0?'down':'up';n.fx=n.x;n.fy=n.y;n.x=nx;n.y=ny;n.t=0;n.moving=true;n.stuck=0;return}}
 n.stuck=(n.stuck||0)+1;if(n.stuck>8){n.ri++;n.stuck=0}}
const dayOut=()=>G.gm!=null&&G.gm>=420&&G.gm<1200&&G.ch>=1&&G.ch<=4;
const WALKERS=[['walkerA',{f:30},'village',[[9,8],[16,8],[16,14],[9,14]],`Ammi Lahbib`,[`A little walk after breakfast keeps the doctor away!`,`As-salamu 'alaykum, Hamza! Greet your grandfather for me.`]],
 ['walkerB',{f:14},'village',[[5,14],[12,15],[20,14],[12,15]],`Lalla Hayat`,[`I'm off to the souk — the tomatoes won't buy themselves!`,`What a beautiful day, alhamdulillah.`]],
 ['walkerC',{f:45},'quarter',[[3,10],[14,9],[25,10],[14,9]],`Si Driss Bennani`,[`I walk my grandchildren to school every morning.`,`Smile, Hamza: "Your smile to your brother is charity." (at-Tirmidhi 1956)`]]];
for(const [id,look,map,route,name,lines] of WALKERS)N(id,{look,route,spd:330,at:()=>dayOut()?[map,route[0][0],route[0][1],'down']:null,talk:async()=>say(pick(lines),name)});
/* children playing near the fountain in the afternoon */
for(const [id,f,x,y] of [['kidPlayA',36,11,12],['kidPlayB',25,14,11]])
 N(id,{look:{f},wander:3,spd:200,at:()=>G.gm>=900&&G.gm<1110&&G.ch>=1&&G.ch<=3?['village',x,y,'down']:null,
  talk:async()=>say(pick([`Tag! You're it, Hamza!`,`We're playing hide-and-seek — don't tell anyone where I hide!`,`Race you to the fountain!`]),id==='kidPlayA'?`Little Ayoub`:`Little Salma`)});
for(let i=0;i<6;i++){const d=NPCDEFS.find(n=>n.id==='buyer'+i);if(d){d.wander=3}}

/* ---------- who lives in Nour: about 20% children, 60% adults and 20% elderly people;
   about 80% of the men are bearded and about 80% of the women wear the hijab ---------- */
const POP={boys:[32,33,36,34],girls:[20,25,38],menBeard:[7,12,45,46,47,48,49,11],menShaven:[50,5],
 women:[14,16,51,52,18],womenNoHijab:[53,21],elderMen:[26,30,31],elderWomen:[54,29]};
/* the mosque crowd and the funeral mourners (men and boys): 3 boys, 9 men (7 bearded), 3 elders out of 15 */
const MEN15=[32,7,12,45,26,46,33,47,48,50,30,49,36,5,31];
for(let i=0;i<15;i++){const d=NPCDEFS.find(n=>n.id==='crowd'+i);if(d)d.look={f:MEN15[i]}}
for(let i=0;i<20;i++){const d=NPCDEFS.find(n=>n.id==='mourner'+i);if(d)d.look={f:[...MEN15,34,11,26,46,7][i]}}
/* souk shoppers: women in hijab, one without, a man, a child and an elderly woman */
[52,46,36,54,51,53].forEach((f,i)=>{const d=NPCDEFS.find(n=>n.id==='buyer'+i);if(d)d.look={f}});

/* ---------- Dad's day ---------- */
{const d=NPCDEFS.find(n=>n.id==='dad'),at0=d.at,talk0=d.talk;
 const dadOut=()=>{const t=G.gm;if(t==null||G.ch<1||G.ch>3||(d.bang&&d.bang()))return null;
  const mt=mosqueTime();if(mt&&mt!=='jumua')return['mosque',2,3,'up'];
  if(t>=450&&t<570)return['souk',11,8,'down'];if(t>=570&&t<720)return['village',14,9,'down'];
  if(t>=840&&t<1020)return['fields',19,8,'down'];if(t>=1020&&t<1170)return['village',14,13,'down'];return null};
 d.at=()=>{const o=at0();if(!o||o[0]!=='home')return o;return dadOut()||o};
 Object.defineProperty(d,'still',{get:()=>G.map==='home'||G.map==='mosque'||G.map==='souk',configurable:true});
 d.talk=async()=>{const L={souk:[`Mom gave me a long list: tomatoes, onions, mint... and a surprise for you!`,`Look how the honest merchants weigh: "Woe to those who give less than they should." (83:1)`],
  village:[`I have errands in the village this morning. Be good, habibi!`,`Have you greeted Ammi Driss and the neighbours today?`],
  fields:[`I'm helping Ilyas with the irrigation. Hard work, but blessed work!`,`"No one has eaten better food than what he eats from the work of his own hands." (al-Bukhari 2072)`],
  mosque:[`The prayer is about to start. Come, stand next to me in the row.`]}[G.map];
  if(L&&!(d.bang&&d.bang()))return say(pick(L),`Dad`);return talk0()}}

/* ---------- Mom's chores ---------- */
const CHORES=[
 {id:'msemen',targets:['seller_cart','stall_cart'],ask:`Could you buy two msemen from Ammi Bouchaib's cart at the souk? Here are a few dirhams.`,hint:`Mom's chore: buy two msemen at the msemen cart in the souk.`,doing:`Ammi Bouchaib wraps two hot msemen in paper. "For your mother — with my salam!"`},
 {id:'trash',targets:['vBin'],ask:`Please take the rubbish bag out to the big bin by the road.`,hint:`Mom's chore: put the rubbish bag in the big bin in front of the house.`,doing:`Hamza drops the bag into the big bin and closes the lid. A clean street — removing harm from the road is charity!`},
 {id:'water',targets:['vPots'],ask:`The flower pots in front of the house are thirsty. Water them, please!`,hint:`Mom's chore: water the flower pots in front of the house.`,doing:`Glug, glug... the flowers drink and seem to smile. "Whoever plants... anything a bird or a person eats from it is charity for him." (al-Bukhari 2320)`},
 {id:'dishes',targets:['kSink'],ask:`Could you wash the dishes in the kitchen sink?`,hint:`Mom's chore: wash the dishes in the kitchen.`,doing:`Hamza washes every plate and glass, then dries them. Sparkling!`},
 {id:'table',targets:['kTable'],ask:`Lunch is almost ready — set the mida in the kitchen, please.`,hint:`Mom's chore: set the round table (mida) in the kitchen.`,doing:`Hamza lays the bread, the plates and the glasses around the mida. Bismillah!`},
 {id:'sweep',targets:['kBroom'],ask:`The kitchen floor is full of crumbs. Sweep it with the broom, please.`,hint:`Mom's chore: sweep the kitchen floor (the broom is in the corner).`,doing:`Swish, swish... Hamza sweeps every corner, even under the mida.`},
 {id:'mint',targets:['seller_veg2'],ask:`Buy a bunch of fresh mint from Lalla Zineb at the souk, for the tea.`,hint:`Mom's chore: buy fresh mint from Lalla Zineb at the souk.`,doing:`Lalla Zineb hands Hamza a big fragrant bunch of mint. "The best for your mother!"`},
 {id:'tea',targets:['grandpa'],ask:`Take this glass of mint tea to Grandpa, carefully — it's hot!`,hint:`Mom's chore: take the glass of tea to Grandpa.`,doing:`Hamza gives Grandpa the tea with both hands. "Baraka Allahu fik, my boy!"`}];
const CHORE_THANKS=[`Allah says: "Lower to them the wing of humility out of mercy, and say: My Lord, have mercy on them as they raised me when I was small." (17:24)`,
 `The Prophet ﷺ himself used to help his family at home. (al-Bukhari 676)`,
 `A man asked who most deserves his good company. The Prophet ﷺ said: "Your mother," three times, "then your father." (al-Bukhari 5971)`];
const choreToday=()=>(G.f.choreDay===G.day?G.f.choreN||0:0);
async function choreAt(id){const c=G.f.chore;if(!c||c.done||c.day!==G.day)return false;const ch=CHORES.find(x=>x.id===c.id);if(!ch||!ch.targets.includes(id))return false;
 sfx('ok');await say(ch.doing);c.done=1;toast(`Done! Go back and tell Mom.`,1800);return true}
for(const id of ['seller_cart','stall_cart','seller_veg2','grandpa']){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;const t0=d.talk;d.talk=async()=>{if(await choreAt(id))return;return t0()}}
N('vBin',{still:1,draw:(x,y)=>{g.fillStyle='#2b2135';g.fillRect(x+2,y+1,12,14);g.fillStyle='#3f7a4a';g.fillRect(x+3,y+2,10,12);g.fillStyle='#2f6a3a';g.fillRect(x+1,y,14,3);g.fillStyle='#e9e4d8';g.fillRect(x+6,y+7,4,2)},
 at:()=>G.ch>=1&&G.ch<=4?['village',9,7,'down']:null,talk:async()=>{if(await choreAt('vBin'))return;await say(`The big green bin of the street. The rubbish truck empties it every morning.`)}});
N('vPots',{still:1,draw:(x,y)=>{for(const [px,c] of [[x+1,'#d9435a'],[x+9,'#f2c84b']]){g.fillStyle='#b8573a';g.fillRect(px,y+9,6,6);g.fillStyle='#3a7a3a';g.fillRect(px+1,y+5,4,4);g.fillStyle=c;g.fillRect(px+1,y+3,2,2);g.fillRect(px+3,y+4,2,2)}},
 at:()=>G.ch>=1&&G.ch<=4?['village',7,7,'down']:null,talk:async()=>{if(await choreAt('vPots'))return;await say(`Mom's flower pots: geraniums and marigolds.`)}});
{const d=NPCDEFS.find(n=>n.id==='mom'),talk0=d.talk;
 d.talk=async()=>{const f=G.f;if(G.ch<1||G.ch>3||!kid()||(d.bang&&d.bang()))return talk0();
  const c=f.chore;
  if(c&&c.day===G.day&&!c.done){const ch=CHORES.find(x=>x.id===c.id);await say(ch?ch.ask:`Thank you, habibi.`,`Mom`);return}
  if(c&&c.done){f.chore=null;if(f.choreDay!==G.day){f.choreDay=G.day;f.choreN=0}f.choreN=(f.choreN||0)+1;
   sfx('heal');await say(pick([`Thank you, my heart! You're such a help.`,`Baraka Allahu fik, habibi! May Allah bless your hands.`,`MashaAllah, what a helpful son!`]),`Mom`);
   await say(CHORE_THANKS[(G.day+f.choreN)%CHORE_THANKS.length]);imanAdd(1,`helping Mom`);return}
  if(choreToday()<3){const ch=CHORES[(G.day*3+choreToday())%CHORES.length];
   await say(choreToday()?`Habibi, could you help me with one more thing?`:`Hamza, I need your help today.`,`Mom`);
   if(!(await ask(ch.ask,[`Yes, Mom!`,`Later, Mom`]))){f.chore={id:ch.id,day:G.day};return}
   await say(`All right — but don't forget, I'm counting on you!`,`Mom`);return}
  return talk0()}}
{const _o=objectives;objectives=function(){const o=_o(),c=G.f&&G.f.chore;
 if(c&&c.day===G.day){const ch=CHORES.find(x=>x.id===c.id);if(ch)o.push(c.done?'Go back to Mom: the chore is done!':ch.hint)}return o}}
