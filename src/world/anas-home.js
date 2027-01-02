/* src/world/anas-home.js
   Anas, Hamza's best friend (Dec 29, the creator's request): the boy with glasses of the kid sheet. He lives with his
   father Si Hamza, his mother Lalla Salima and his two little sisters Khadija (6) and Aicha (4) in the brown-roofed
   house at the top left of the village, which nobody lived in. Its room is a painting of the set (mirrored and
   recoloured: assets/art/room-anas.png) with the creator's furniture.
   (All files share one scope and load in the order of src/manifest.json.) */
Object.assign(C2LOOK,{147:'kidGlasses',165:'anasDad',166:'anasMom',167:'khadija',168:'aicha'});
const R3_N=R3_A.map(r=>[...r].reverse().join(''));   /* the room is mirrored */
ARTP.then(()=>loadImg('room3anas','art/room-anas.png')).then(()=>{const m=MAPS.anas;if(m){m.pre=null;m.objs=null}});
{const m=room3('anas',R3_N,"Anas's house");
 /* left room: the sitting room; middle: the TV corner; right: the dining room */
 m.F('sedari',3.4,6.2,[[2,4],[3,4],[5,4],[2,5]],{z:4*16+6});m.F('teaTable',4.1,7.4,[[4,6],[5,6]]);
 m.F('tv',9.2,5.0,[[9,4],[10,4]]);m.F('plantS',11.4,5.0,[[11,4]]);
 m.F('photos',14.5,5.0,[[14,4]]);m.F('plantB',18.6,5.0,[[18,4]]);m.F('dining',16.5,8.2,[[15,6],[16,6],[17,6],[15,7],[16,7],[17,7]]);
 warp(m,10,10,'village',-9,-12,'down')}   /* back outside, on the path below the door */
/* the door of the brown-roofed house in the village */
{const v=MAPS.village;if(v){warp(v,9,10,'anas',10,9,'up');warp(v,9,11,'anas',10,9,'up')}}   /* its door: the two D squares at x=9, y=10-11 of the village grid (the steps and the path in front of them) */

/* the family */
const anasAtHome=()=>kid()&&G.ch>=1&&G.ch<=4;
const NA=(id,o)=>{N(id,Object.assign({nv:1},o))};
NA('siHamza',{look:{f:165},still:1,at:()=>anasAtHome()?['anas',3,7,'right']:null,
 talk:async()=>{await say(`Welcome, Hamza! Anas talks about you all the time.`,`Si Hamza`);
  await say(`The Prophet ﷺ said: "A person is on the religion of his close friend, so let each of you look at whom he befriends." (Abu Dawud 4833) I'm glad Anas has a friend like you.`,`Si Hamza`)}});
NA('salima',{look:{f:166},still:1,at:()=>anasAtHome()?['anas',14,8,'down']:null,
 talk:async()=>say(pick([`Hamza! Come in, come in. Would you like some mint tea and msemen?`,`Khadija, Aicha — don't climb on the sofa!`]),`Lalla Salima`)});
NA('khadija',{look:{f:167},wander:1,at:()=>anasAtHome()?['anas',9,7,'down']:null,
 talk:async()=>say(`I'm Khadija! I'm six. Anas is teaching me Surat al-Ikhlas.`,`Khadija`)});
NA('aicha',{look:{f:168},wander:1,at:()=>anasAtHome()?['anas',11,8,'down']:null,
 talk:async()=>{await say(`I'm Aicha... I'm four.`,`Aicha`);await say(`Aicha hides behind her big sister and giggles.`)}});
/* Anas: his story places stay; otherwise he is at home in the evening, and plays in front of his house by day */
{const d=NPCDEFS.find(n=>n.id==='anas');if(d){const a0=d.at,t0=d.talk;
 d.at=()=>{const a=a0();if(!kid()||G.ch>4)return a;const p=GPT(),eve=G.gm>=p.maghrib||G.gm<p.sunrise;
  if(eve&&(!a||a[0]!=='mosque'))return['anas',6,8,'down'];
  if(a)return a;return['village',8,11,'down']};
 d.talk=async()=>{if(G.map==='anas'){await say(`This is my house! My little sisters keep asking about you.`,`Anas`);return}return t0()}}}
