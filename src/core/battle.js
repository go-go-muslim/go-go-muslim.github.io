/* src/core/battle.js
   Battles against vices (cards as moves).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- BATTLE ---------- */
let VICES={},VPOOL={};
function drawVice(id,x,y,t,hit){const V=VICES[id];const bob=Math.sin(t/300)*2;y+=bob;if(hit&&Math.floor(t/60)%2)return;
 g.fillStyle=shade(V.c,-.45);g.beginPath();g.ellipse(x+24,y+46,20,4,0,0,7);g.fill();
 g.fillStyle=shade(V.c,-.3);g.beginPath();g.moveTo(x+2,y+46);for(let i=0;i<=9;i++){g.lineTo(x+2+i*5,y+46-(i%2?5:0)+Math.sin(t/160+i)*1.5)}g.quadraticCurveTo(x+50,y+8,x+24,y+4);g.quadraticCurveTo(x-2,y+8,x+2,y+46);g.fill();
 g.fillStyle=V.c;g.beginPath();g.moveTo(x+4,y+44);for(let i=0;i<=8;i++){g.lineTo(x+4+i*5,y+44-(i%2?5:0)+Math.sin(t/160+i)*1.5)}g.quadraticCurveTo(x+48,y+10,x+24,y+6);g.quadraticCurveTo(x,y+10,x+4,y+44);g.fill();
 g.fillStyle=shade(V.c,.35);g.beginPath();g.ellipse(x+17,y+16,6,4,-.5,0,7);g.fill();g.fillStyle=shade(V.c,.6);g.fillRect(x+14,y+13,2,2);
 g.fillStyle='#fff';g.fillRect(x+13,y+20,8,7);g.fillRect(x+27,y+20,8,7);g.fillStyle='#2b2135';
 const e=V.eyes,bl=(t%3200)<120;if(bl){g.fillRect(x+13,y+24,8,1);g.fillRect(x+27,y+24,8,1)}
 else if(e==='sleepy'){g.fillRect(x+13,y+23,8,2);g.fillRect(x+27,y+23,8,2)}else if(e==='angry'){g.fillRect(x+16,y+23,3,3);g.fillRect(x+29,y+23,3,3);g.fillRect(x+11,y+17,10,2);g.fillRect(x+27,y+17,10,2)}else if(e==='shifty'){const o=Math.floor(t/700)%2?0:-3;g.fillRect(x+18+o,y+22,3,3);g.fillRect(x+32+o,y+22,3,3)}else if(e==='proud'){g.fillRect(x+15,y+21,3,2);g.fillRect(x+29,y+21,3,2);g.fillRect(x+11,y+15,10,1);g.fillRect(x+27,y+15,10,1)}else if(e==='swirl'){g.fillRect(x+15,y+22,4,1);g.fillRect(x+15,y+22,1,3);g.fillRect(x+29,y+22,4,1);g.fillRect(x+32,y+22,1,3)}else{g.fillRect(x+16,y+22,3,3);g.fillRect(x+30,y+22,3,3)}
 g.fillRect(x+20,y+32,9,2);if(V.prop==='coin'){g.fillStyle='#e8b923';g.beginPath();g.arc(x+42,y+34,5,0,7);g.fill();g.fillStyle='#b08a10';g.fillRect(x+41,y+31,2,6)}if(V.prop==='crown'){g.fillStyle='#e8b923';g.fillRect(x+16,y+2,16,4);g.fillRect(x+16,y-1,3,3);g.fillRect(x+23,y-2,3,4);g.fillRect(x+29,y-1,3,3)}if(V.prop==='zzz'){g.fillStyle='#fff';const o=Math.floor(t/400)%3;g.fillRect(x+40,y+4-o,5,1);g.fillRect(x+44,y+5-o,1,1);g.fillRect(x+40,y+8-o,5,1)}if(V.prop==='steam'){g.fillStyle='#ffffffa0';g.fillRect(x+6,y+2+Math.floor(t/200)%3,2,4);g.fillRect(x+40,y+3+Math.floor(t/240)%3,2,4)}}
function renderBattle(){const b=battle,V=b.danger?DANGER[b.danger]:VICES[b.foe.id];const sky=g.createLinearGradient(0,0,0,100);sky.addColorStop(0,shade(V.bg,.3));sky.addColorStop(1,V.bg);g.fillStyle=sky;g.fillRect(0,0,160,144);
 g.fillStyle=shade(V.bg,.12);for(let i=0;i<6;i++){const sx=(i*41+Math.floor(clock/60))%180-10;g.fillRect(sx,10+i*13,14,1)}
 const ent=Math.max(0,1-(clock-b.t0)/650);
 g.fillStyle=shade(V.bg,-.25);g.beginPath();g.ellipse(120+ent*80,62,32,7,0,0,7);g.fill();g.beginPath();g.ellipse(40-ent*80,104,38,8,0,0,7);g.fill();
 const dF=b.danger?drawDanger:drawVice;if(b.faint){const k=Math.min(1,(clock-b.faint)/700);g.save();g.globalAlpha=1-k;dF(b.foe.id,96+(b.danger?k*60:0),14+(b.danger?0:k*30),clock,false);g.restore()}
 else dF(b.foe.id,96+ent*80,14,clock,b.hitT>clock);
 {const sh=b.meHitT>clock?(Math.floor(clock/50)%2?3:-3):0;const me=drawBattleHero(b,sh,ent)?null:charImg(playerLook(),'up',false,0);if(me){const h=58,w=me.width*h/me.height;g.imageSmoothingEnabled=true;g.drawImage(me,42+sh-ent*80-w/2,104-h,w,h);g.imageSmoothingEnabled=false}}
 for(const fx of b.fx){const k=Math.min(1,(clock-fx.t0)/fx.dur);
  if(fx.k==='orb'){const e=k*k*(3-2*k),x=46+(118-46)*e,y=70+(38-70)*e-Math.sin(k*Math.PI)*14;for(let i=1;i<5;i++){const kk=Math.max(0,e-i*.06);g.globalAlpha=.5-i*.1;g.fillStyle=fx.c;g.fillRect(46+(118-46)*kk-2,70+(38-70)*kk-Math.sin(kk*Math.PI)*14-2,4,4)}g.globalAlpha=1;g.fillStyle=fx.c;g.beginPath();g.arc(x,y,5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,2.5,0,7);g.fill()}
  if(fx.k==='burst'){for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=4+k*22;g.globalAlpha=1-k;g.fillStyle=i%2?'#fff':fx.c;g.fillRect(120+Math.cos(a)*r-1,38+Math.sin(a)*r-1,3,3)}g.globalAlpha=1}
  if(fx.k==='wave'){for(let j=0;j<3;j++){const kk=Math.max(0,Math.min(1,k*1.3-j*.15)),x=118+(44-118)*kk,y=40+(76-40)*kk+Math.sin(kk*12+j)*5;g.globalAlpha=.85;g.fillStyle=shade(fx.c,-.3);g.beginPath();g.arc(x,y,6-j,0,7);g.fill();g.fillStyle=fx.c;g.beginPath();g.arc(x-1,y-1,4-j,0,7);g.fill()}g.globalAlpha=1}
  if(fx.k==='heal'){for(let i=0;i<9;i++){const x=24+((i*13)%40),y=96-((k*60+i*9)%60);g.fillStyle=i%2?'#fff3a0':'#ffffff';g.fillRect(x,y,2,2);g.fillRect(x-1,y+1,4,0.5)}}}
 b.fx=b.fx.filter(fx=>clock-fx.t0<fx.dur);
 if(b.glow>clock){g.fillStyle=`rgba(255,233,160,${(b.glow-clock)/600})`;g.fillRect(0,0,160,144)}}
function bfx(k,c,dur){battle.fx.push({k,c,t0:clock,dur});return sleep(dur)}
function bars(){const b=battle,f=b.foe,V=b.danger?DANGER[b.danger]:VICES[f.id];$('#fn').textContent=tr(V.name).toUpperCase();$('#fl').textContent='Lv'+f.lvl;const fp=Math.max(0,f.hp/f.max);const fb=$('#fb');fb.style.width=fp*100+'%';fb.className=fp<.25?'low':fp<.5?'mid':'';const mp=Math.max(0,G.nur/maxNur());const mb=$('#mb');mb.style.width=mp*100+'%';mb.className=mp<.25?'low':mp<.5?'mid':'';$('#ml').textContent='Lv'+G.lvl;$('#mn').textContent=`Nur ${Math.max(0,G.nur)}/${maxNur()}`}
async function battleIntro(){sfx('enc');for(let i=0;i<3;i++){flash('#ffffff',110);await sleep(170)}setCut(t=>{const k=Math.min(1,t/420);g.fillStyle='#000';for(let r=0;r<9;r++){const w=Math.ceil(k*160);if(r%2)g.fillRect(0,r*16,w,16);else g.fillRect(160-w,r*16,w,16)}},true);await sleep(460)}
async function wildBattle(){const pool=VPOOL[Math.min(G.ch,6)]||VPOOL[1];const id=pick(pool);await doBattle(id,Math.max(1,G.lvl+rint(-1,1)),false)}
async function startBattle(foe){await battleIntro();battle=Object.assign({hitT:0,meHitT:0,glow:0,fx:[],t0:clock,pose:'point'},foe);setCut(null);$('#bt').hidden=false;bars();await sleep(700)}
async function duaTurn(st){battle.pose='dua';if(!st.acted){if(!st.duaLesson){st.duaLesson=1;G.mistakes++}sfx('no');G.nur=Math.min(maxNur(),G.nur+Math.ceil(maxNur()*.05));bars();await say(`Hamza makes du'a again... Du'a is always heard — but Allah also asks us to act. A man asked: "Shall I tie my camel and trust, or leave it and trust?" The Prophet ﷺ said: "Tie it, and trust." (Tirmidhi 2517)`);return true}
 st.acted=false;st.boost=1.5;G.nur=Math.min(maxNur(),G.nur+Math.ceil(maxNur()*.15));battle.glow=clock+600;sfx('heal');bfx('heal','#fff',900);bars();await say(`"Ya Allah, help me!" Hamza makes du'a, and his heart grows firm. His next action will be blessed.`);return true}
async function bagTurn(st){const B=G.bag;const i=await ask('Bag',[fmt('Dates ×{n}',{n:B.dates}),fmt('Water ×{n}',{n:B.water}),'Back']);if(i===2)return false;
 if(G.ch===3&&G.f.suhoor&&!G.f.iftar){await say('Hamza is fasting! No eating or drinking until Maghrib.');return false}
 if(i===0){if(!B.dates){await say('No dates left. Mom always has some at home.');return false}B.dates--;battle.pose='dates';G.nur=Math.min(maxNur(),G.nur+Math.ceil(maxNur()*.45));sfx('heal');bars();st.acted=true;await say('Hamza eats a few dates. Bismillah! His strength comes back — the body needs food: that is taking the means.');return true}
 if(!B.water){await say('The bottle is empty. Fill it at a well or a fountain.');return false}B.water--;battle.pose='water';G.nur=Math.min(maxNur(),G.nur+Math.ceil(maxNur()*.25));sfx('heal');bars();st.acted=true;await say('Hamza drinks some water, sitting down, in three sips. Bismillah!');return true}
async function doBattle(id,lvl,forced){const V=VICES[id];await startBattle({foe:{id,lvl,hp:30+lvl*12,max:30+lvl*12}});
 await say(fmt('{intro} {name} ({ar}) appeared!',{intro:tr(V.intro),name:tr(V.name).toUpperCase(),ar:V.ar}));const st={acted:true,boost:1};let result=null;
 while(!result){battle.pose=null;const a=await ask('What will Hamza do?',['Use a faith card',"Du'a",'Bag',forced?'(cannot walk away)':'Walk away']);let used=false;
  if(a===0){const list=G.cards.map(id=>CARDS[id]);const i=await ask('Which card?',[...list.map(c=>`${tr(c.n)} · ${tr(c.type==='Tawadu'?"Tawadu'":c.type)} ${c.pw}`),tr('Back')]);if(i>=list.length)continue;const c=list[i];battle.pose='cardUp';
   let mult=V.weak.includes(c.type)?2:V.resist.includes(c.type)?.5:1;const dmg=Math.max(1,Math.round(c.pw/4*(1+G.lvl*.12)*mult*st.boost*(.85+R()*.15)*(.8+(G.iman==null?50:G.iman)/250)));st.boost=1;st.acted=true;used=true;await say(fmt('Hamza uses {c}!',{c:tr(c.n)}));hideDlg();
   battle.meAtk=clock+300;battle.pose='cardThrow';sfx('sel');await bfx('orb',TYPES[c.type],520);sfx('hit');bfx('burst',TYPES[c.type],420);battle.hitT=clock+500;if(mult>1)flash('#ffffff',150);battle.foe.hp-=dmg;bars();await sleep(520);
   if(mult>1)await say('It touched the heart! Super effective!');else if(mult<1)await say("It barely reached... not very effective.");
   if(battle.foe.hp<=0){result='win';break}}
  else if(a===1)used=await duaTurn(st);
  else if(a===2){battle.pose='bag';const k=await ask('Bag',['Food and water','Tools (staff, stones...)','Back']);if(k===0)used=await bagTurn(st);else if(k===1)await say("You can't hit Laziness or Anger with a stick! This enemy is inside you — use your faith cards.")}
  else{if(forced){await say("Hamza can't walk away from this one — it's inside him.");continue}battle.pose='away';if(R()<.75){await say('Hamza walks away. Sometimes leaving the place of temptation is the wisest move.');result='run';break}used=true;await say("The whisper follows him...")}
  if(!used)continue;
  const line=pick(V.lines);await say(fmt('{name}: "{line}"',{name:tr(V.name),line:tr(line)}));hideDlg();battle.foeAtk=clock+760;await bfx('wave',V.c,560);const d=Math.max(2,Math.round((5+battle.foe.lvl*2.2)*(.8+R()*.4)));G.nur-=d;sfx('hit');battle.meHitT=clock+450;flash(shade(V.c,.3),160);bars();await sleep(420);
  if(G.nur<=0){result='lose'}}
 if(result==='win'){battle.faint=clock;battle.pose='win';sfx('ok');await sleep(650);await say(fmt('{name} faded away! {lesson}',{name:tr(V.name),lesson:tr(V.lesson)}));await gainXp(8*battle.foe.lvl+4)}
 if(result==='lose'&&(battle.pose='tired'))await say(fmt("Hamza's Nur faded... {name} won this time.",{name:tr(V.name)}));
 return endBattle(result)}
async function gainXp(xp){G.xp+=xp;G.wins++;await say(fmt('Hamza gained {n} Iman points.',{n:xp}));while(G.xp>=G.lvl*25){G.xp-=G.lvl*25;G.lvl++;G.nur=maxNur();sfx('lvl');battle.glow=clock+600;await say(fmt("Hamza's Iman grew to level {l}! Nur is now {n}.",{l:G.lvl,n:maxNur()}))}}
async function endBattle(result){await fadeOut();battle=null;$('#bt').hidden=true;hideDlg();
 if(result==='lose'){G.nur=maxNur();const back=G.ch>=1?['mosque',6,7,'up']:['home',6,6,'up'];loadMap(...back);await fadeIn();await say('Hamza feels low... but remembers: "Every child of Adam makes mistakes, and the best of those who make mistakes are those who repent." (Tirmidhi 2499)');if(!has('tawba')){await giveCard('tawba');await giveName('ghafur')}else await say('Hamza makes istighfar. His Nur is restored. Try again!')}else await fadeIn();
 if(G.nur<=0)G.nur=1;return result}
