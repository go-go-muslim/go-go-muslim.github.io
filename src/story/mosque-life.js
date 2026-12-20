/* src/story/mosque-life.js
   Mosque life: Jumu'ah and prayer-time crowds.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- BOOT ---------- */

/* ---------- MOSQUE LIFE: Jumu'ah on Friday around Dhuhr, a row of men at every prayer ---------- */
let gameNow=function(){return window.__NOW?new Date(window.__NOW):new Date()};
function mosqueTime(){if(G.ch>=5||['dream','haram','masa','arafah','mina'].includes(G.map))return null;const now=gameNow(),pt=prayerTimes(now);
 if(now.getDay()===5){const d=(now-pt.dhuhr)/60000;if(d>-50&&d<50)return 'jumua'}
 for(const k of ['fajr','dhuhr','asr','maghrib','isha']){const d=(now-pt[k])/60000;if(d>-12&&d<25)return k}return null}
const JSEATS=[];for(const y of [4,5,6])for(const x of [2,3,4,5,8,9,10,11])JSEATS.push([x,y]);
const PSEATS=[[3,3],[4,3],[5,3],[7,3],[8,3],[9,3],[10,3],[11,3]];
const JMEN=['dad','grandpa','bilal','driss','yassine','ilyas','reader','karim','anas'];
for(const id of JMEN){const d=NPCDEFS.find(n=>n.id===id);if(!d)continue;const at0=d.at,sit0=d.sit;
 d.at=()=>{const o=at0();if(o&&mosqueTime()==='jumua'){const i=JMEN.indexOf(id);return['mosque',JSEATS[i][0],JSEATS[i][1],'up']}return o};
 d.sit=()=>mosqueTime()==='jumua'?'up':(typeof sit0==='function'?sit0():sit0)}
{const d=NPCDEFS.find(n=>n.id==='imam'),at0=d.at;d.at=()=>{const o=at0();const mt=mosqueTime();if(!o||o[0]!=='mosque'||!mt)return o;return mt==='jumua'?['mosque',7,2,'down']:['mosque',6,2,'up']};
 const t0=d.talk;d.talk=async()=>{const mt=mosqueTime();if(mt==='jumua')return jumuaKhutba();if(mt&&G.ch>=1)return congregation(mt);return t0()}}
const CROWD_F=[7,8,10,31,30,26,9,6,28,12,8,10,7,31,9];
for(let i=0;i<15;i++)N('crowd'+i,{look:{f:CROWD_F[i]},still:1,sit:()=>mosqueTime()==='jumua'?'up':0,
 at:()=>{const mt=mosqueTime();if(!mt)return null;if(mt==='jumua')return['mosque',JSEATS[9+i][0],JSEATS[9+i][1],'up'];return PSEATS[i]?['mosque',PSEATS[i][0],PSEATS[i][1],'up']:null},
 talk:async()=>say(mosqueTime()==='jumua'?pick([`(whispering) Shh — the khutba is about to begin.`,`Jumu'ah mubarak, Hamza!`]):pick([`The prayer is about to start. Come, fill the gap in the row!`,`As-salamu 'alaykum, Hamza. Did you make wudu?`]),`Worshipper`)});
async function jumuaKhutba(){const I=`Imam Yusuf`,key='j'+gameNow().toDateString();
 if(G.f[key]){await say(`Jumu'ah mubarak, Hamza! See you next Friday, in sha' Allah.`,I);return}
 await say(`(Imam Yusuf climbs the minbar. The whole mosque falls silent.)`);
 await say(`Al-hamdu lillah. Dear brothers, today let us remember our neighbours. The Prophet ﷺ said: "Whoever believes in Allah and the Last Day, let him honour his neighbour." (Bukhari 6019)`,I);
 await say(`Greet them, help them, share your food with them — Muslim or not. Being a good neighbour is a sign of true faith.`,I);
 await quiz(`During the khutba, what should Hamza do?`,[`Listen in silence`,`Chat quietly with Karim`,`Play a game`],0,`Yes. Even saying "be quiet" to someone during the khutba is idle talk. (Bukhari 934)`,`The khutba is a lesson from Allah's house: we listen in silence.`,I);
 await fadeOut();await say(`Everyone stands. Behind the imam, the rows pray the two rak'ahs of Jumu'ah — in place of Dhuhr.`);await fadeIn();
 G.f[key]=1;imanAdd(3,`Jumu'ah prayer`);await heal(`After the prayer, people shake hands and smile. Hamza feels light and happy. Nur restored.`)}
async function congregation(k){const I=`Imam Yusuf`;
 if(!has('salat')){await say(`It's prayer time. Watch how we pray, Hamza — soon Uncle Bilal and I will teach you.`,I);return}
 const key='c'+k+gameNow().toDateString();if(G.f[key]){await say(`May Allah accept our prayer, Hamza.`,I);return}
 const a=await ask(`The iqama is about to be called. Join the row?`,[`Yes, join the prayer`,`Not now`]);if(a)return;
 await fadeOut();await say(`Hamza stands in the row, shoulder to shoulder with the others, and prays behind the imam.`);await fadeIn();
 G.f[key]=1;imanAdd(2,`praying in congregation`);await heal(`"Prayer in congregation is twenty-seven times better than praying alone." (Bukhari 645)`)}
{const quiet=async id=>{const mt=mosqueTime(),key='q'+id+gameNow().toDateString();if(mt==='jumua'&&!G.f[key]){G.f[key]=1;await say(`The streets are quiet — it's Friday, and the men have gone to the mosque for Jumu'ah.`)}};
 for(const id of ['village','quarter','fields']){const prev=MAPS[id].onEnter;MAPS[id].onEnter=async()=>{if(prev)await prev();await quiet(id)}}
 const pm=MAPS.mosque.onEnter;MAPS.mosque.onEnter=async()=>{if(pm)await pm();const mt=mosqueTime(),key='m'+(mt||'')+gameNow().toDateString();
  if(mt==='jumua'&&!G.f[key]){G.f[key]=1;await say(`The mosque is full! Men and boys from all over the village sit in rows, waiting for Imam Yusuf's Friday sermon.`)}
  else if(mt&&!G.f[key]){G.f[key]=1;await say(`It's prayer time — more people than usual have come to pray together.`)}}}
loadMap('home',7,4,'left');
requestAnimationFrame(frame);
