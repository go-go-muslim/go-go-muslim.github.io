/* src/story/tawhid/darih-battle.js
   Step 5: Tawhid vs Shirk, Grandpa's battle at the darih.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   TAWHID vs SHIRK — Grandpa's battle at the darih
   ===================================================================== */
function bigGrandpa(x,y,t,st){const b=Math.sin(t/420)*.6,glow=st.glow>t;
 g.fillStyle='rgba(40,30,20,.25)';g.beginPath();g.ellipse(x,y,20,3.4,0,0,7);g.fill();
 g.fillStyle='#e8c34a';g.beginPath();g.ellipse(x-6,y-2,6,2.4,0,0,7);g.ellipse(x+8,y-2,6.4,2.4,0,0,7);g.fill();
 const dj=g.createLinearGradient(x-18,0,x+18,0);dj.addColorStop(0,'#e3d2ae');dj.addColorStop(.6,'#cdb894');dj.addColorStop(1,'#a89470');g.fillStyle=dj;
 g.beginPath();g.moveTo(x-11,y-54+b);g.quadraticCurveTo(x-17,y-30,x-18,y-4);g.lineTo(x+18,y-4);g.quadraticCurveTo(x+17,y-30,x+12,y-54+b);g.closePath();g.fill();
 g.strokeStyle='rgba(110,90,60,.55)';g.lineWidth=.7;for(const k of [-8,-1,7]){g.beginPath();g.moveTo(x+k,y-44);g.quadraticCurveTo(x+k*1.3,y-24,x+k*1.5,y-5);g.stroke()}
 g.fillStyle='#7a6646';for(let yy=y-50;yy<y-14;yy+=3){g.beginPath();g.arc(x+1,yy+b,.7,0,7);g.fill()}
 /* forward arm, pointing at the foe */
 g.fillStyle='#bba67e';g.beginPath();g.moveTo(x+6,y-50+b);g.quadraticCurveTo(x+20,y-50,x+30,y-49+b);g.lineTo(x+30,y-43+b);g.quadraticCurveTo(x+18,y-42,x+8,y-40+b);g.fill();
 pointHand(x+32,y-46+b,{a:0,r:3.2,skin:'#d49a72',out:'#6e4630',shade:'rgba(110,60,35,.7)'});
 /* raised arm, index finger up: tawhid */
 const ra=glow?-2:0;g.fillStyle='#d8c6a0';g.beginPath();g.moveTo(x-10,y-50+b);g.quadraticCurveTo(x-16,y-66,x-12,y-82+ra);g.lineTo(x-5,y-81+ra);g.quadraticCurveTo(x-8,y-66,x-3,y-50+b);g.fill();
 pointHand(x-8.6,y-84+ra,{a:-Math.PI/2,r:3.4,skin:'#d49a72',out:'#6e4630',shade:'rgba(110,60,35,.7)'});
 if(glow||st.aura>t){const k=glow?(st.glow-t)/700:.3;const gl=g.createRadialGradient(x-8,y-95,0,x-8,y-95,14);gl.addColorStop(0,`rgba(255,240,170,${.95*Math.min(1,k+.3)})`);gl.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=gl;g.beginPath();g.arc(x-8,y-95,14,0,7);g.fill()}
 /* head in the pointed hood, turned towards the foe */
 const hx=x+1,hy=y-63+b;
 g.fillStyle='#cdb894';g.beginPath();g.moveTo(hx-11,hy+12);g.quadraticCurveTo(hx-13,hy-6,hx-4,hy-16);g.quadraticCurveTo(hx-1,hy-21,hx-3,hy-26);g.quadraticCurveTo(hx+8,hy-18,hx+11,hy-6);g.quadraticCurveTo(hx+13,hy+4,hx+11,hy+12);g.fill();
 g.strokeStyle='#8f7b55';g.lineWidth=.7;g.stroke();
 g.fillStyle='#3d2e22';g.beginPath();g.ellipse(hx+2,hy-1,7.6,10,0,0,7);g.fill();
 g.fillStyle='#d8a07a';g.beginPath();g.ellipse(hx+3,hy-1,6.4,8.6,0,0,7);g.fill();g.beginPath();g.moveTo(hx+8.6,hy-2);g.lineTo(hx+11,hy+1);g.lineTo(hx+8.4,hy+2);g.fill();
 g.fillStyle='#fbfaf6';g.beginPath();g.ellipse(hx+2.6,hy-8.2,6,2.4,0,Math.PI,0);g.fill();
 g.fillStyle='#f2efe9';g.beginPath();g.moveTo(hx-3,hy);g.quadraticCurveTo(hx-2,hy+11,hx+3,hy+15);g.quadraticCurveTo(hx+8,hy+11,hx+9.4,hy+1);g.quadraticCurveTo(hx+5,hy+4,hx+2,hy+3);g.fill();
 g.fillStyle='#e8e4dc';g.fillRect(hx+3,hy+2.2,5.6,1.1);
 g.fillStyle='#2a1a10';g.fillRect(hx+5,hy-3.4,1.6,1.5);g.strokeStyle='#eceae4';g.lineWidth=.9;g.beginPath();g.moveTo(hx+3,hy-5.6);g.lineTo(hx+7.6,hy-5.2);g.stroke();
 if(typing&&st.who==='gp'){g.fillStyle='#5a2a22';g.beginPath();g.ellipse(hx+6,hy+4,1.6,Math.abs(Math.sin(t/70))*1.2+.2,0,0,7);g.fill()}}
function bigHmad(x,y,t,st){const hp=st.foeHP/100,s=.78+.22*hp,shk=st.hitFoe>t?Math.sin(t/25)*2.4:0,van=st.vanish?Math.min(1,(t-st.vanish)/1600):0;
 if(van>=1)return;g.save();g.globalAlpha=1-van;g.translate(x+shk+van*30,y);g.scale(s,s);
 g.fillStyle='rgba(40,30,20,.25)';g.beginPath();g.ellipse(0,0,20,3.4,0,0,7);g.fill();
 g.fillStyle='#d9b24a';g.beginPath();g.ellipse(-7,-2,6,2.4,0,0,7);g.ellipse(7,-2,6,2.4,0,0,7);g.fill();
 g.fillStyle='#3a2a22';g.fillRect(-9,-14,6,12);g.fillRect(3,-14,6,12);
 const bd=g.createRadialGradient(-6,-36,4,0,-30,26);bd.addColorStop(0,'#8a5f3e');bd.addColorStop(1,'#5a3c26');g.fillStyle=bd;g.beginPath();g.ellipse(0,-32,21,22,0,0,7);g.fill();
 g.strokeStyle='rgba(30,20,10,.45)';g.lineWidth=.7;g.beginPath();g.moveTo(0,-52);g.lineTo(0,-12);g.stroke();
 /* arms raised defensively */
 const ah=st.hitFoe>t?-6:0;g.fillStyle='#6b4a30';g.beginPath();g.moveTo(-16,-44);g.quadraticCurveTo(-26,-44+ah,-30,-50+ah);g.lineTo(-26,-54+ah);g.quadraticCurveTo(-20,-50,-12,-50);g.fill();
 g.beginPath();g.moveTo(-17,-30);g.quadraticCurveTo(-26,-30,-31,-34+ah/2);g.lineTo(-29,-38+ah/2);g.quadraticCurveTo(-22,-36,-15,-37);g.fill();
 g.fillStyle='#c98a62';g.beginPath();g.ellipse(-30,-55+ah,3.2,3.6,0,0,7);g.ellipse(-31,-37+ah/2,3.2,3.2,0,0,7);g.fill();
 /* round head, red tarboosh */
 g.fillStyle='#c98a62';g.beginPath();g.arc(-2,-62,10.4,0,7);g.fill();
 g.fillStyle='#a8282a';g.beginPath();g.moveTo(-9,-69);g.lineTo(-7,-79);g.lineTo(4,-79);g.lineTo(6,-69);g.fill();g.fillStyle='#1a1414';g.fillRect(-1.5,-80,1.2,4);
 g.fillStyle='#1d1410';g.beginPath();g.ellipse(-8,-58,5.4,1.8,.15,0,7);g.ellipse(-1,-57.6,4,1.6,-.1,0,7);g.fill();
 g.fillStyle='#fff';g.beginPath();g.ellipse(-9,-64,1.9,1.4,0,0,7);g.ellipse(-3,-64.4,1.7,1.3,0,0,7);g.fill();g.fillStyle='#1d1410';g.fillRect(-10.4,-64.6,1.1,1.1);g.fillRect(-4.4,-65,1.1,1.1);
 g.fillStyle='rgba(220,80,70,.35)';g.beginPath();g.arc(-10,-59,2.4,0,7);g.fill();
 if(hp<.6){const d=(t/260)%1;g.fillStyle='rgba(160,210,255,.8)';g.beginPath();g.ellipse(4,-66+d*8,1,1.6,0,0,7);g.fill()}
 if(typing&&st.who==='foe'){g.fillStyle='#3a1a14';g.beginPath();g.ellipse(-6,-55,2,Math.abs(Math.sin(t/60))*1.6+.3,0,0,7);g.fill()}
 g.restore();
 if(van>0){for(let i=0;i<9;i++){const p=(van+i/9)%1;g.fillStyle=`rgba(80,50,100,${.45*(1-p)})`;g.beginPath();g.arc(x+Math.sin(i*2.3)*16*p+van*30,y-36-p*30+Math.cos(i)*8,5+p*9,0,7);g.fill()}}}
function darihBattleScene(st){return _t=>{const t=clock;
 if(IMG.darihBg)g.drawImage(IMG.darihBg,0,0,160,144);else{/* (before the creator's backdrop) */
 const sky=g.createLinearGradient(0,0,0,84);sky.addColorStop(0,'#bfe0f6');sky.addColorStop(1,'#f4e6c6');g.fillStyle=sky;g.fillRect(0,0,160,144);
 g.fillStyle='#d9c79e';g.beginPath();g.moveTo(0,62);g.quadraticCurveTo(40,50,80,60);g.quadraticCurveTo(120,48,160,58);g.lineTo(160,84);g.lineTo(0,84);g.fill();
 if(SP.qubba)g.drawImage(SP.qubba,58,14,44,50);
 g.fillStyle='#e9dcc0';g.fillRect(0,62,160,82);g.fillStyle='#b9a37a';for(let x=2;x<160;x+=5)g.fillRect(x,64,1.4,1.4);for(let x=0;x<160;x+=5)g.fillRect(x,80,1.2,1.2);}
 /* the two sides of the screen */
 g.fillStyle='rgba(255,226,120,.10)';g.fillRect(0,0,80,144);g.fillStyle='rgba(80,40,110,.10)';g.fillRect(80,0,80,144);
 /* aura of tawhid around Grandpa */
 if(st.aura>t){const k=(st.aura-t)/900;g.strokeStyle=`rgba(255,226,120,${.8*k})`;g.lineWidth=2;g.beginPath();g.ellipse(47,90,16+6*(1-k),25+6*(1-k),0,0,7);g.stroke()}
 /* standing on the courtyard ground of the backdrop: Grandpa left of the door, the keeper under the fig tree */
 if(!drawBattleFigures(t,st)){g.save();g.translate(47,112);g.scale(.55,.55);bigGrandpa(0,0,t,st);g.restore();g.save();g.translate(115,113);g.scale(.6,.6);bigHmad(0,0,t,st);g.restore();}
 /* bars */
 const bar=(x,y,w,v,c,lab,al)=>{g.fillStyle='rgba(20,15,30,.8)';g.fillRect(x-1,y-1,w+2,10);g.fillStyle='#444';g.fillRect(x,y+5,w,3);g.fillStyle=c;g.fillRect(al?x+w*(1-v/100):x,y+5,w*Math.max(0,v)/100,3);g.fillStyle='#fff';g.font='bold 4.4px sans-serif';g.textAlign=al?'right':'left';g.fillText(tr(lab),al?x+w-1:x+1,y+3.6);g.textAlign='left'};
 bar(3,2,58,100,'#ffd84a',`Tawhid`);bar(99,2,58,st.foeHP,'#9a4ad0',`Shirk`,1);
 /* effects */
 for(const f of st.fx){const k=(t-f.t0)/f.d;if(k<0||k>1)continue;
  if(f.k==='beam'){const sx=50,sy=66,ex=112,ey=84;g.save();g.globalAlpha=1-k*.5;g.strokeStyle='#fff3b0';g.lineWidth=4*(1-k)+1;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(80,30,ex,ey);g.stroke();
   g.strokeStyle='#ffd84a';g.lineWidth=1.4;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(80,30,ex,ey);g.stroke();
   for(let i=0;i<10;i++){const p=(k*1.6+i/10)%1,px=(1-p)*(1-p)*sx+2*(1-p)*p*80+p*p*ex,py=(1-p)*(1-p)*sy+2*(1-p)*p*30+p*p*ey;g.fillStyle=i%2?'#fff':'#ffd84a';g.fillRect(px-1,py-1,2,2)}
   g.globalAlpha=Math.min(1,(1-k)*2);g.fillStyle='rgba(60,40,10,.75)';g.fillRect(44,16,72,11);g.fillStyle='#ffe27a';g.font='bold 6px serif';g.textAlign='center';g.fillText('﴿ '+(f.ref||'')+' ﴾',80,24);g.textAlign='left';g.restore()}
  if(f.k==='ring'){g.strokeStyle=`rgba(255,240,180,${1-k})`;g.lineWidth=2;g.beginPath();g.arc(115,84,6+k*24,0,7);g.stroke()}
  if(f.k==='smoke'){for(let i=0;i<7;i++){const p=(k+i/7)%1,px=104-44*p,py=82+Math.sin(i*2+t/90)*6;if(px<64){g.fillStyle=`rgba(255,226,120,${.6*(1-p)})`;g.beginPath();g.arc(64,py,2+p*3,0,7);g.fill();continue}g.fillStyle=`rgba(90,40,110,${.55*(1-p)})`;g.beginPath();g.arc(px,py,4+p*5,0,7);g.fill()}}
  if(f.k==='flash'){g.fillStyle=`rgba(255,255,230,${.7*(1-k)})`;g.fillRect(0,0,160,144)}}
 /* the title card */
 const tk=(t-st.t0)/2200;if(tk<1){const a=tk<.15?tk/.15:tk>.8?(1-tk)/.2:1;g.save();g.globalAlpha=a;
  g.fillStyle='#1a1208';g.fillRect(0,0,160,144);g.fillStyle='#f6d46a';g.beginPath();g.moveTo(0,0);g.lineTo(92,0);g.lineTo(68,144);g.lineTo(0,144);g.fill();
  g.fillStyle='#3a1d52';g.beginPath();g.moveTo(92,0);g.lineTo(160,0);g.lineTo(160,144);g.lineTo(68,144);g.fill();
  g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(92,0);g.lineTo(76,60);g.lineTo(86,64);g.lineTo(68,144);g.stroke();
  g.textAlign='center';g.fillStyle='#5a3a08';g.font='bold 15px serif';g.fillText('التوحيد',38,40);g.font='bold 7px sans-serif';g.fillText(tr(`Tawhid`).toUpperCase(),38,52);
  g.fillStyle='#d9b6ff';g.font='bold 15px serif';g.fillText('الشرك',124,64);g.font='bold 7px sans-serif';g.fillText(tr(`Shirk`).toUpperCase(),124,76);g.textAlign='left';g.restore()}}}
async function darihBattle(){const H=`Ssi Kharkhouri`,GP=`Grandpa`,st={foeHP:100,fx:[],hitFoe:0,glow:0,aura:0,t0:clock,who:'',vanish:0};
 await fadeOut();setCut(darihBattleScene(st));await fadeIn();sfx('lvl');shake(500,3);st.t0=clock;await sleep(2300);
 const R=[
  {c:`Sidi Lahcen is a wali, close to Allah. He carries your du'a up to Him — that's why people come!`,ref:'2:186 · 39:3',ok:`Allah is near — no one carries our du'a`,
   a:`Allah says: "When My servants ask about Me — I am near. I answer the call of the caller when he calls upon Me." (2:186) And He tells us the idol-worshippers said the very same thing as you: "We only worship them so that they bring us nearer to Allah." (39:3)`,
   w:[`The darih needs new paint`,`Candles are too expensive`]},
  {c:`We don't worship him! We only ask him to intercede for us with Allah.`,ref:'10:18 · 39:44',ok:`All intercession belongs to Allah`,
   a:`That is exactly what they said: "These are our intercessors with Allah." (10:18) But Allah answers: "Say: to Allah belongs all intercession." (39:44) So we ask Allah: "O Allah, let Your Prophet intercede for me" — not a man in a grave.`,
   w:[`Intercession is only for rich people`,`Nobody intercedes on the Day of Judgement`]},
  {c:`But we all believe that Allah is the Creator! How can that be shirk?`,ref:'10:31',ok:`Believing He creates is not enough`,
   a:`The people of Makkah believed it too! "Say: who provides for you from the sky and the earth?... They will say: Allah." (10:31) Yet they were not Muslims, because they gave their worship — their du'a, their sacrifices — to others besides Him.`,
   w:[`Allah is not the Creator`,`Creation is not important`]},
  {c:`The saint hears us from his grave! He sees our needs!`,ref:'35:13-14',ok:`The dead do not hear our call`,
   a:`Allah says about those called upon besides Him: "They do not own even the thin skin of a date-stone. If you call them, they do not hear your call; and if they heard, they could not answer you." (35:13-14)`,
   w:[`Maybe he is just sleeping`,`Only on Fridays`]},
  {c:`Without the baraka of the darih, misfortune will fall on the village! Fill the jar!`,ref:'6:17 · 9:34',ok:`Harm and good are only from Allah`,
   a:`"If Allah touches you with harm, none can remove it but He." (6:17) And Allah warns of men who "devour people's wealth unjustly and turn them away from the way of Allah." (9:34) The poor of this village are hungry, Ssi Kharkhouri, while your jar grows fat.`,
   w:[`The village has enough money`,`Misfortune comes from black cats`]},
  {c:`Shrines over graves are a good tradition! The Prophet himself loved them!`,ref:'al-Bukhari 1330 · Muslim 970',ok:`The Prophet ﷺ forbade building over graves`,
   a:`No, Ssi Kharkhouri. In his final illness the Prophet ﷺ said: "Allah cursed the Jews and the Christians: they took the graves of their prophets as places of worship." (al-Bukhari 1330) And he forbade plastering graves and building over them. (Muslim 970) He protected tawhid until his last breath.`,
   w:[`Tradition is always right`,`The dome is very pretty`]}];
 await say(`Enough, old man! You chase away my visitors, you stop the sacrifices... You are ruining Sidi Lahcen's baraka!`,H);st.who='gp';
 await say(`Ssi Kharkhouri, I have no quarrel with you — only with what pulls people away from their Lord. Speak, and let the Book of Allah answer.`,GP);
 for(let r=0;r<R.length;r++){const X=R[r];st.who='foe';st.fx.push({k:'smoke',t0:clock,d:1200});await say(X.c,H);st.aura=clock+900;
  st.who='';const opts=[X.ok,...X.w],ord=window.__TEST?[0,1,2]:shuffle([0,1,2]);const i=await ask(`Hamza watches Grandpa. Which answer fits this claim?`,ord.map(k=>opts[k]));
  if(ord[i]!==0){sfx('no');G.mistakes++;await say(`(Grandpa glances at Hamza and smiles.) That doesn't answer him, my son. Listen...`,GP)}else{sfx('ok');emote('me','!',600)}
  st.who='gp';st.glow=clock+900;st.fx.push({k:'beam',t0:clock,d:1300,ref:X.ref});st.fx.push({k:'flash',t0:clock+400,d:400});st.fx.push({k:'ring',t0:clock+450,d:700});setTimeout(()=>{st.hitFoe=clock+600;shake(300,2)},450);sfx('hit');
  await say(X.a,GP);st.foeHP=Math.max(0,Math.round(100*(1-(r+1)/R.length)));st.who=''}
 st.who='foe';await say(`I... I... (Ssi Kharkhouri looks at the crowd. Everyone has heard. His voice trembles.)`,H);st.who='';
 st.vanish=clock;sfx('lvl');await sleep(1800);
 await say(`(Ssi Kharkhouri grabs his prayer beads and hurries away through the crowd... He is never seen at the darih again.)`);
 await fadeOut();setCut(null);await fadeIn();return true}
