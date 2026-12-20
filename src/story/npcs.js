/* src/story/npcs.js
   NPC definitions: who stands where, and what they say.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- NPC DEFINITIONS ---------- */
const N=(id,o)=>NPCDEFS.push(Object.assign({id},o));
N('mom',{still:1,look:LK.mom,at:()=>G.ch===5?null:['home',7,3,'down'],talk:momTalk,bang:()=>G.ch===0&&!G.f.introDone&&!busy});
N('dad',{still:1,look:LK.dad,at:()=>G.ch===5?null:['home',7,4,'left'],talk:dadTalk,bang:()=>(G.ch===3&&G.f.iftar&&!G.f.fitr)||(G.ch===4&&(!G.f.zmoney||(has('zakat')&&!G.f.hajjGo)))});
N('grandpa',{look:LK.grandpa,at:()=>{if(G.ch===5)return null;if((G.ch<=1&&!G.f.stars)||(G.ch===3&&!G.f.hilal))return['hill',5,3,'right'];return['home',5,5,'down']},sit:()=>G.map==='home'?'down':0,talk:grandpaTalk,bang:()=>(G.ch===1&&!G.f.stars)||(G.ch===3&&!G.f.hilal)});
N('maryam',{look:LK.maryam,at:()=>{if(G.ch===5)return null;if(G.ch===1&&!knows('sami'))return['village',14,10,'left'];return['home',3,6,'up']},talk:maryamTalk,spark:()=>G.ch===1&&G.f.stars&&!knows('sami')});
N('telescope',{obj:'scope',at:()=>['hill',7,2],talk:scopeTalk});
N('cat',{obj:'cat',at:()=>['village',8,7],talk:catTalk,spark:()=>G.ch===1&&G.f.stars&&!knows('rahim')});
N('ants',{draw:(x,y)=>drawAnthill(x,y),at:()=>G.ch===1&&!knows('basir')?['village',8,14]:null,talk:antsTalk,spark:()=>G.f.stars});
N('leaf',{obj:'spark',at:()=>G.ch===1&&!knows('alim')?['village',11,15]:null,talk:leafTalk,spark:()=>G.f.stars});
N('birds',{obj:'birds',at:()=>['village',13,14],talk:birdsTalk,spark:()=>G.ch===1&&G.f.stars&&!knows('razzaq')});
N('karim',{look:LK.karim,at:()=>{const f=G.f;if(G.ch===1&&!f.creator)return['quarter',6,8,'down'];if(G.ch===3&&f.suhoor&&!has('sabr'))return['village',8,12,'right'];if(G.ch>=4)return G.ch===5?null:['fields',20,8,'down'];return['school',1,7,'up']},sit:()=>G.map==='school'?'up':0,talk:karimTalk,bang:()=>(G.ch===1&&G.f.stars&&!G.f.creator)||(G.ch===3&&G.f.suhoor&&!has('sabr'))});
N('imam',{still:1,look:LK.imam,at:()=>{if(G.ch===5)return null;if(G.ch===3&&G.f.fitr&&!G.f.eid)return['quarter',20,13,'down'];return['mosque',6,3,'down']},talk:imamTalk,bang:()=>(G.ch===1&&ch1Ready())||(G.ch===2&&has('taharah')&&!has('salat'))||(G.ch===2&&G.f.drissDied&&!G.f.janazaPrayed)||(G.ch===3&&G.f.fitr&&!G.f.eid)||(G.ch===4&&G.f.zmoney&&G.f.zsheep&&G.f.zcorn&&!has('zakat'))});
N('bilal',{still:1,look:LK.bilal,at:()=>G.ch===5?null:['mosque',2,7,'left'],talk:bilalTalk,bang:()=>G.ch===2&&!has('taharah')});
N('anas',{look:LK.anas,at:()=>{if(G.ch===2)return['mosque',10,5,'up'];if(G.ch===3&&!G.f.forgot)return['village',21,12,'left'];if(G.ch===3||G.ch===4||G.ch===6)return['mosque',11,4,'up'];return null},talk:anasTalk,bang:()=>(G.ch===2&&has('salat')&&!has('khushu'))||(G.ch===3&&!G.f.forgot&&G.f.suhoor)});
N('teacher',{look:LK.teacher,still:1,at:()=>['school',5,3,'down'],talk:teacherTalk,bang:()=>kid()&&G.f.lessonDay!==G.day});
N('stuA',{look:LK.stuA,sit:'up',at:()=>kid()&&G.ch<=3?['school',1,5,'up']:null,talk:async()=>say(pick([`I'm Lina. Ms. Salma's lessons are the best!`,`Shh, I'm copying the board.`]),`Lina`)});
N('stuB',{look:LK.stuB,sit:'up',at:()=>kid()&&G.ch<=3?['school',7,5,'up']:null,talk:async()=>say(pick([`I'm Sara. I want to be a scientist one day.`,`Did you do the homework, Hamza?`]),`Sara`)});
N('stuC',{look:LK.stuC,sit:'up',at:()=>kid()&&G.ch<=3?['school',8,5,'up']:null,talk:async()=>say(pick([`I'm Youssef. Maths is hard... but I'm getting better!`,`My grandfather studied at al-Qarawiyyin, you know.`]),`Youssef`)});
N('reader',{look:LK.reader,sit:'up',at:()=>G.ch===5?null:['mosque',3,4,'up'],talk:readerTalk});
N('omar',{look:LK.omar,at:()=>kid()&&G.ch<=2&&!G.f.window&&!has('sidq')?['village',6,13,'right']:null,talk:omarTalk,wander:1});
N('josephOut',{still:1,look:LK.joseph,at:()=>G.f._jout?['village',1,11,'down']:null});
N('joseph',{look:LK.joseph,sit:'down',at:()=>['joseph',4,2,'down'],talk:josephTalk,bang:()=>(G.f.window&&!has('sidq'))||(G.f.plate&&!has('jar'))});
N('adam',{look:LK.adam,at:()=>{if(G.ch<2||G.ch===5)return null;if(!G.f.adamTalk)return['quarter',12,8,'down'];return['adam',5,6,'up']},talk:adamTalk});
N('adamMom',{look:LK.adamMom,at:()=>['adam',8,5,'left'],talk:adamMomTalk});
N('adamDad',{look:LK.adamDad,sit:'down',at:()=>['adam',6,2,'down'],talk:adamDadTalk});
N('driss',{look:LK.driss,sit:'down',at:()=>G.f.drissDied?null:['village',15,12,'down'],talk:drissTalk});
N('fatima',{look:LK.fatima,sit:'down',at:()=>G.f.drissDied?['driss',1,5,'down']:null,talk:fatimaTalk,bang:()=>G.f.janazaPrayed&&!has('janaza')});
N('yassine',{look:LK.yassine,at:()=>['fields',27,6,'up'],talk:yassineTalk,bang:()=>(G.ch===4&&!G.f.zsheep)||(kid()&&G.ch>=2&&!has('shajaa'))});
N('ilyas',{look:LK.ilyas,at:()=>['fields',23,10,'right'],talk:ilyasTalk,bang:()=>(G.ch===4&&!G.f.zcorn)||(kid()&&G.ch>=1&&!has('ihsan'))});
N('tariq',{still:1,look:LK.tariq,at:()=>kid()&&G.ch>=2&&G.ch<=3&&!has('nasr')?['quarter',15,10,'right']:null,talk:bullyEvent});
N('zayd',{still:1,look:LK.zayd,at:()=>kid()&&G.ch>=2&&G.ch<=3&&!has('nasr')?['quarter',16,10,'left']:null,talk:bullyEvent,bang:()=>true});
[[26,3],[28,2],[30,3],[27,4],[29,4]].forEach(([x,y],i)=>N('sheep'+i,{obj:'sheep',at:()=>['fields',x,y],wander:1,talk:async()=>{await say(pick([`Baaa!`,`The sheep munches grass, ignoring you.`,`Baa... baa.`]))}}));
N('dog',{obj:'dog',at:()=>['fields',11,3],talk:dogTalk});
const ROCKS=[[8,6,'u'],[16,7,'d'],[21,6,'u']];ROCKS.forEach(([x,y,d],i)=>N('rock'+i,{obj:'rock',at:()=>G.f['rock'+i]?['fields',x,y+(d==='u'?-1:1)]:['fields',x,y],talk:()=>rockTalk(i)}));
// dream
N('townA',{still:1,look:LK.townA,at:()=>!G.f.dreamLeft||G.f.dreamBack?['dream',4,7,'right']:null,talk:townTalk});
N('townB',{still:1,look:LK.townB,at:()=>!G.f.dreamLeft||G.f.dreamBack?['dream',10,7,'left']:null,talk:townTalk});
[[3,4],[5,4],[9,4],[11,4]].forEach(([x,y],i)=>N('idol'+i,{obj:()=>G.f['idol'+i]?'rubble':'idol',at:()=>['dream',x,y],talk:()=>idolTalk(i)}));
N('bigidol',{obj:'idol',big:true,at:()=>['dream',7,3],talk:async()=>{await say(G.f.dreamLeft?`The biggest statue. Hamza leaves this one standing... and waits.`:`The biggest statue of all, decorated with offerings of food it will never eat.`)}});
// hajj
N('guide',{still:1,look:LK.guide,at:()=>({haram:['haram',14,14,'left'],masa:['masa',5,5,'left'],arafah:['arafah',11,8,'left'],mina:['mina',6,8,'right']})[G.map]||null,talk:guideTalk});
N('momHajj',{still:1,look:LK.momHajj,at:()=>({haram:['haram',7,15,'up'],arafah:['arafah',8,8,'up'],mina:['mina',12,8,'left']})[G.map]||null,talk:momHajjTalk});
[['p1','pilgrim',3,3],['p2','pilgrim3',16,3],['p3','pilgrim2',3,14],['p4','pilgrim',16,15]].forEach(([id,lk,x,y])=>N(id,{look:LK[lk],at:()=>['haram',x,y,'down'],talk:async()=>{await say(pick([`Labbayk Allahumma labbayk!`,`Assalamu alaykum, brother! May Allah accept your Hajj.`,`I came all the way from Indonesia. We are all the same here, in white.`,`Salam! From Senegal. SubhanAllah, look at all these people — one Lord, one qibla.`]))}}));
[['arafP1','pilgrim2',5,5],['arafP2','pilgrim3',13,9]].forEach(([id,lk,x,y])=>N(id,{look:LK[lk],at:()=>['arafah',x,y,'up'],talk:async()=>{await say(pick([`Ya Allah, forgive me and my parents...`,`The Prophet ﷺ said the best du'a is the du'a of the Day of Arafah. (Tirmidhi 3585)`]))}}));
[['j0',2,4,4],['j1',3,9,4],['j2',5,14,4]].forEach(([id,w,x,y],i)=>N(id,{obj:'jamra',w,at:()=>['mina',x,y],talk:()=>jamraTalk(i)}));
