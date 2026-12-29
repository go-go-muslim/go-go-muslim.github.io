/* src/story/tawhid/characters.js
   Characters of the arc.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- characters ---------- */
Object.assign(LK,{brahim:{f:31},mehdi:{f:5},zohra:{f:23},shama:{f:21},hmad:{f:26},kaddour:{f:8},fatna:{f:20},sahir:{f:'sorc'},client:{f:16},vis1:{f:9},vis2:{f:17}});
const T1ok=()=>G.ch>=1&&G.ch<5&&G.f.dream&&!has('qasam');
const T2ok=()=>has('qasam')&&!has('tamima')&&G.ch>=1&&G.ch<5;
const T3ok=()=>has('tamima')&&!has('dua')&&G.ch>=1&&G.ch<5&&G.day>(G.f.t2day||0);
const T5ok=()=>false;
const T6ok=()=>has('nasiha')&&!has('ruqya')&&G.ch>=3&&G.ch<5;
/* Si Brahim sells his oranges at the souk (Dec 29): at the stall of oranges and vegetables, its left corner */
N('brahim',{look:LK.brahim,still:1,nv:1,at:()=>G.ch>=1&&G.ch<5?['souk',9,19,'down']:null,bang:T1ok,talk:brahimTalk});
N('mehdi',{look:LK.mehdi,still:1,at:()=>{if(!T2ok())return null;return G.f.t2s?['forest',5,9,'right']:['home',8,6,'left']},bang:T2ok,talk:mehdiTalk});
N('anasF',{look:{f:147},still:1,at:()=>T2ok()&&G.f.t2s?['forest',7,10,'left']:null,talk:mehdiTalk});
N('yousF',{look:{f:34},still:1,at:()=>T2ok()&&G.f.t2s?['forest',4,10,'right']:null,talk:mehdiTalk});
N('picnic',{draw:drawPicnic,at:()=>T2ok()&&G.f.t2s?['forest',5,10,'down']:null,talk:mehdiTalk});
N('zohra',{look:LK.zohra,still:1,at:()=>G.ch>=1&&G.ch<5&&!has('dua')?['shrine',12,5,'up']:null,talk:zohraTalk});
N('shama',{look:LK.shama,still:1,at:()=>G.ch>=1&&G.ch<5&&!has('nasiha')?['shrine',9,7,'right']:null,talk:async()=>say(pick([`Candles for Sidi Lahcen! Two dirhams each!`,`People come from far away to light candles here.`]),`Candle seller`)});
N('hmad',{look:LK.hmad,still:1,at:()=>G.ch>=1&&G.ch<5&&!has('nasiha')?['shrine',16,6,'left']:null,bang:T5ok,talk:hmadTalk});
N('boxjar',{draw:drawJar,at:()=>G.ch>=1&&G.ch<5&&!has('nasiha')?['shrine',15,5,'down']:null,talk:async()=>say(`A big clay jar full of coins and notes. A sign says: "For the baraka of Sidi Lahcen".`)});
N('grandpaS',{look:LK.grandpa,still:1,at:()=>G.f.t3s&&!has('nasiha')&&G.ch<5?['shrine',11,6,'right']:null,bang:()=>T3ok()||T5ok(),talk:grandpaShrineTalk});
N('kaddour',{look:LK.kaddour,still:1,at:()=>G.f.t4on?['shrine',7,6,'right']:null,talk:async()=>say(`...`)});
N('sheepS',{draw:drawSheep,at:()=>G.f.t4on?['shrine',6,6,'right']:null,talk:async()=>say(`Baa!`)});
N('fatna',{look:LK.fatna,still:1,at:()=>G.f.t4on?['shrine',8,8,'up']:null,talk:async()=>say(`...`)});
N('rooster',{draw:drawRooster,wander:2,at:()=>G.f.t4on&&!G.f.roosterBack?['shrine',10,8,'right']:null,talk:roosterTalk});
N('vis1',{look:LK.vis1,at:()=>has('nasiha')&&G.ch<5?['shrine',10,6,'up']:null,talk:async()=>say(pick([`I came to greet the dead and make du'a for them — and to ask Allah directly for my needs.`,`Grandpa Hamza's words changed this place. Now people raise their hands to Allah.`]),`Visitor`)});
N('vis2',{look:LK.vis2,at:()=>has('dua')&&G.ch<5?['shrine',20,9,'left']:null,talk:async()=>say(`As-salamu 'alaykum, people of these graves... may Allah have mercy on you. (Muslim 975)`,`Visitor`)});
N('sahir',{look:LK.sahir,still:1,at:()=>T6ok()?['forest',18,4,'down']:null,bang:T6ok,talk:sahirTalk});
N('client',{look:LK.client,still:1,at:()=>T6ok()?['forest',18,5,'up']:null,talk:async()=>say(`He says he can bring back my lost luck... I gave him all my savings.`,`Young woman`)});
N('fireF',{draw:drawFire,at:()=>T6ok()?['forest',16,4,'down']:null,talk:async()=>say(`Strange herbs crackle in the fire. The smoke smells bitter.`)});
