/* src/core/battle-dangers.js
   Real-world danger battles: tools and proportional self-defense.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ----- real-world dangers: tools and proportional self-defense ----- */
let DANGER={};
const ACTS={staff:"Swing the shepherd's staff",stone:'Throw a stone',shout:'Shout and stand tall',protect:'Stand between it and the weak',help:'Call for help',sandal:'Strike with your sandal',words:'Speak firmly: "Stop! Leave him alone."',push:'Push him back to break free',bat:'Grab a stick and hit him hard'};
async function dangerBattle(id,forced){const D=DANGER[id];await startBattle({danger:id,foe:{id,lvl:G.lvl,hp:D.hp+G.lvl*4,max:D.hp+G.lvl*4}});
 await say(D.intro);const st={acted:true,boost:1,guard:false,attacked:false,helpIn:0};let result=null;
 while(!result){battle.pose=null;const a=await ask('What will Hamza do?',['Act',"Du'a",'Bag',forced?'(cannot run)':'Run']);let used=false;
  if(a===0){const i=await ask('How?',[...D.acts.map(k=>ACTS[k]),'Back']);if(i>=D.acts.length)continue;used=await doAct(D,D.acts[i],st);if(battle.foe.hp<=0){result='win';break}}
  else if(a===1)used=await duaTurn(st);
  else if(a===2)used=await bagTurn(st);
  else{if(forced){await say(D.noRun);continue}result='run';await say('Hamza backs away carefully.');break}
  if(!used)continue;
  if(st.helpIn){st.helpIn--;if(!st.helpIn){await say(D.helpArrive);result='win';break}}
  await say(pick(D.lines));hideDlg();battle.foeAtk=clock+700;await bfx('wave',D.c,520);let dmg=rint(D.atk[0],D.atk[1])+Math.floor(G.lvl/2);
  if(st.guard){dmg=Math.ceil(dmg/2);st.guard=false}G.nur-=dmg;st.attacked=true;sfx('hit');battle.meHitT=clock+450;flash('#ffffff',120);bars();await sleep(420);if(G.nur<=0)result='lose'}
 if(result==='win'){battle.faint=clock;battle.pose='win';sfx('ok');await sleep(650);await say(D.win);await gainXp(10+G.lvl*4)}
 if(result==='lose'&&(battle.pose='tired'))await say(D.lose);
 return endBattle(result)}
async function doAct(D,k,st){
 if(k==='staff'&&!G.bag.staff){await say("Hamza doesn't have a staff.");return false}
 if(k==='bat'){battle.pose='stick';G.mistakes++;sfx('no');await say('Hamza stops himself. Self-defense means using only what is needed to stop the harm — never revenge or excess. "Fight those who fight you, but do not transgress; Allah does not love transgressors." (2:190)');await toast('A mistake — and a lesson learned');return false}
 if(k==='push'&&!st.attacked){G.mistakes++;sfx('no');await say("He hasn't hit anyone yet. Self-defense is to stop harm, not to start a fight. Try firm words first.");await toast('A mistake — and a lesson learned');return false}
 st.acted=true;battle.pose={stone:'stone1',staff:'staff1',shout:'shout',protect:'protect',help:'help',words:'stop',sandal:'sandal',push:'push'}[k]||null;
 if(k==='protect'){st.guard=true;await say(D.protect);return true}
 if(k==='help'&&D.helpEnds){if(!st.helpIn){st.helpIn=2;await say(D.help)}else await say('Help is on the way — hold on!');return true}
 const base=D.dmg[k]||0;if(!base){await say(D.no[k]||'It has no effect.');return true}
 const dmg=Math.round((base+G.lvl*2)*st.boost*(.85+R()*.3));st.boost=1;await say(D.msg[k]);hideDlg();battle.meAtk=clock+300;if(battle.pose==='stone1')battle.pose='stone2';else if(battle.pose==='staff1')battle.pose='staff2';sfx('sel');await bfx('orb',k==='shout'||k==='words'?'#ffffff':'#c9a24a',420);sfx('hit');bfx('burst','#ffffff',380);battle.hitT=clock+500;battle.foe.hp-=dmg;bars();await sleep(420);return true}
function drawDanger(id,x,y,t,hit){if(hit&&Math.floor(t/60)%2)return;const bob=Math.round(Math.sin(t/250)*1.5);y+=bob;const P2=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+24,y+46,22,4,0,0,7);g.fill();
 if(id==='wolf'){const E='#2b2135';P2(9,17,30,15,E);P2(6,13,12,12,E);P2(3,18,6,6,E);P2(7,9,3,5,E);P2(13,9,3,5,E);P2(36,15,10,5,E);P2(12,31,4,13,E);P2(32,31,4,13,E);P2(20,31,4,12,E);
  P2(10,18,28,13,'#8a909c');P2(7,14,10,10,'#8a909c');P2(4,19,5,4,'#8a909c');P2(8,10,1,4,'#8a909c');P2(14,10,1,4,'#8a909c');P2(37,16,8,3,'#8a909c');P2(13,31,2,12,'#6e737e');P2(33,31,2,12,'#6e737e');P2(21,31,2,11,'#6e737e');
  P2(12,24,24,7,'#c8ccd4');P2(9,16,2,2,'#f2c12e');P2(10,16,1,1,E);P2(3,21,2,1,E);if(Math.floor(t/500)%2){P2(4,23,5,1,'#fff');P2(4,24,4,1,'#c04050')}}
 else if(id==='scorpion'){const E='#2b2135',c='#8a5a2a',d='#5a3a1a';P2(14,26,20,10,E);P2(15,27,18,8,c);P2(17,28,4,2,'#a8784a');for(let i=0;i<4;i++){P2(12-i,30+i*2,4,1,d);P2(32+i,30+i*2,4,1,d)}
  P2(6,22,9,6,E);P2(7,23,7,4,c);P2(3,19,4,4,E);P2(4,20,2,2,c);P2(34,22,9,6,E);P2(35,23,7,4,c);P2(41,19,4,4,E);P2(42,20,2,2,c);
  const s=Math.floor(t/300)%2;P2(22,10,5,17,E);P2(23,11,3,15,c);P2(24,5-s,10,6,E);P2(25,6-s,8,4,c);P2(32,8-s,4,5,E);P2(33,9-s,2,3,'#e04848');P2(18,27,2,2,'#fff');P2(27,27,2,2,'#fff')}
 else{const cc=charImg(LK.tariq,'down',false,0);if(cc){const h=50,w=cc.width*h/cc.height;g.imageSmoothingEnabled=true;g.drawImage(cc,x+24-w/2,y+48-h,w,h);g.imageSmoothingEnabled=false}}}
