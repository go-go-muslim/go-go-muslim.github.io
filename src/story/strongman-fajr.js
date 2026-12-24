/* src/story/strongman-fajr.js
   Side challenge from chapter 2: "The heaviest lift".
   Abololy, the village strongman, lifts a barbell all day at the street gym (north of the souk).
   He boasts and mocks Hamza; the first three times Hamza only answers "...". Everyone knows he never
   comes to Fajr. At the fourth encounter Hamza speaks: a strong believer is better (Muslim 2664) —
   but harder than any barbell is getting up for Fajr on a cold winter morning.
   That night Hamza walks into Abololy's dream: the adhan says "as-salatu khayrun mina-n-nawm", and the
   player helps him lift his warm blanket by pressing A and B in turn. He understands; the dream fades,
   Hamza wakes up, goes to the mosque for Fajr... and Abololy is there too.
   (All files share one scope and load in the order of src/manifest.json.) */
const QAS=`Abololy`,SAAD=`Saad`;
const qT=()=>(G.day||1)*1440+(G.gm||0);

/* ---------- the street gym, top right of the souk ---------- */
set(MAPS.souk,18,5,'P');MAPS.souk.signs['18,5']=`STREET GYM — free for everyone. "The strong believer is better and more beloved to Allah than the weak believer, and in both there is good." (Muslim 2664)`;
{const _oe=MAPS.souk.onEnter;MAPS.souk.onEnter=async()=>{G.f.soukVisit=(G.f.soukVisit||0)+1;if(_oe)await _oe()}}
function drawRack(x,y){const O='#2b2135';g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x-2,y+13,20,3);
 g.fillStyle='#55525e';g.fillRect(x+1,y-6,2.2,20);g.fillRect(x+12.8,y-6,2.2,20);g.fillRect(x-1,y+12,18,2);
 g.fillStyle='#9a98a6';g.fillRect(x-4,y-1,24,1.4);
 for(const px of [x-4,x+17]){g.fillStyle=O;g.fillRect(px,y-4.5,3,8.4);g.fillStyle='#3d3b48';g.fillRect(px+.5,y-4,2,7.4)}
 g.fillStyle='#3d3b48';for(const [px,py] of [[x+2,y+9],[x+6,y+9]]){g.beginPath();g.arc(px,py,2.2,0,7);g.fill()}}
/* the strongman: broad shoulders, red tank top, grey joggers, black beard, lifting a barbell */
function strongman(x,y,o={}){const t=clock,O='#2b2135',sk='#c98d62',cx=x+8;
 const ph=o.still?0:(1-Math.cos(t/520))/2,barY=y-1-ph*9;
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(cx,y+15,9,2.4,0,0,7);g.fill();
 if(!o.noMat){g.fillStyle='#3e4a5a';g.fillRect(x-7,y+12.6,30,3.4)}
 /* legs */
 g.fillStyle=O;g.fillRect(cx-6,y+6,5.4,9);g.fillRect(cx+.6,y+6,5.4,9);g.fillStyle='#8d8f99';g.fillRect(cx-5.5,y+6,4.4,8);g.fillRect(cx+1.1,y+6,4.4,8);
 g.fillStyle='#1f1c22';g.fillRect(cx-6,y+13.4,5.6,1.8);g.fillRect(cx+.4,y+13.4,5.6,1.8);
 /* torso (a V shape) */
 g.fillStyle=O;g.beginPath();g.moveTo(cx-8.4,y-1.2);g.lineTo(cx+8.4,y-1.2);g.lineTo(cx+5.4,y+7.2);g.lineTo(cx-5.4,y+7.2);g.closePath();g.fill();
 g.fillStyle='#b8342e';g.beginPath();g.moveTo(cx-7.6,y-.6);g.lineTo(cx+7.6,y-.6);g.lineTo(cx+4.8,y+6.6);g.lineTo(cx-4.8,y+6.6);g.closePath();g.fill();
 g.fillStyle=sk;g.beginPath();g.moveTo(cx-2.2,y-.6);g.lineTo(cx,y+1.6);g.lineTo(cx+2.2,y-.6);g.fill();
 /* arms: shoulder → elbow (out) → hands on the bar */
 for(const sd of [-1,1]){const sx=cx+sd*7.4,sy=y,ex=cx+sd*(11.2-ph*1.2),ey=y+2.8-ph*7.4,hx=cx+sd*9.6,hy=barY;
  g.lineCap='round';g.strokeStyle=O;g.lineWidth=4.4;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(hx,hy);g.stroke();
  g.strokeStyle=sk;g.lineWidth=3.4;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(hx,hy);g.stroke();
  g.fillStyle='#d9a073';g.beginPath();g.ellipse((sx+ex)/2+sd*.4,(sy+ey)/2-.4,1.8,1.2,0,0,7);g.fill()}
 /* head with short black hair and a beard */
 const hy=y-5;g.fillStyle=O;g.beginPath();g.arc(cx,hy,4.3,0,7);g.fill();g.fillStyle=sk;g.beginPath();g.arc(cx,hy,3.7,0,7);g.fill();
 g.fillStyle='#1a1414';g.beginPath();g.arc(cx,hy-.8,3.8,Math.PI*1.05,Math.PI*1.95);g.fill();
 g.beginPath();g.moveTo(cx-3.6,hy+.4);g.quadraticCurveTo(cx,hy+5.6,cx+3.6,hy+.4);g.lineTo(cx+2.6,hy+1.2);g.quadraticCurveTo(cx,hy+3,cx-2.6,hy+1.2);g.fill();
 g.fillStyle=O;if(o.eyes==='closed'){g.fillRect(cx-2.4,hy-.4,1.6,.5);g.fillRect(cx+.8,hy-.4,1.6,.5)}else{g.fillRect(cx-2,hy-.9,1,1.2);g.fillRect(cx+1,hy-.9,1,1.2)}
 g.fillStyle='#7a3b2a';g.fillRect(cx-1,hy+1.6,2,.6);
 /* the barbell */
 if(!o.noBar){g.fillStyle='#9a98a6';g.fillRect(cx-16,barY-.6,32,1.3);
  for(const sd of [-1,1]){const px=cx+sd*14.2-(sd<0?3:0);g.fillStyle=O;g.fillRect(px,barY-5,3,10);g.fillStyle='#3d3b48';g.fillRect(px+.5,barY-4.5,2,9);g.fillStyle='#55525e';g.fillRect(px+(sd<0?-1.6:2.6),barY-3.2,1.6,6.4)}}}
/* the creator's strongman sheet (features/people2.js loads it into ABO): at the gym he alternates
   standing, lifting a heavy crate and flexing; in the mosque he is seen from behind */
function aboDraw(x,y){const ph=(clock/1000)%6,k=G.map==='mosque'?'w_back':ph<2?'w_front':ph<3.6?'w_box':ph<4.3?'w_front':'w_flex',c=ABO[k];
 if(!c)return strongman(x,y);
 if(G.map!=='mosque'){g.fillStyle='#3e4a5a';g.fillRect(x-7,y+12.6,30,3.4)}
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+8,y+15,8,2.2,0,0,7);g.fill();
 const w=c.width/2,h=c.height/2;g.drawImage(c,x+8-w/2,y+15.6-h,w,h)}
N('qassim',{still:1,draw:(x,y)=>aboDraw(x,y),
 at:()=>{if(G.ch<2)return null;if(G.f.qasFajr&&G.map==='mosque'&&mosqueTime()==='fajr')return['mosque',7,7,'up'];return['souk',23,3,'down']},
 bang:()=>G.ch>=2&&!G.f.qasMet,talk:()=>qassimTalk()});
N('gymrack',{still:1,draw:drawRack,at:()=>['souk',20,2,'down'],talk:async()=>say(`A heavy barbell rack. The plates say "20 kg" — each one!`)});
N('saad',{look:{f:35},still:1,at:()=>G.ch>=2?['souk',21,4,'up']:null,talk:async()=>{const f=G.f;
 if(f.qasFajr)return say(`Did you hear? Abololy prays Fajr at the mosque now! He says the blanket was the heaviest weight of his life.`,SAAD);
 if(f.qasN)return say(`The strongest man in Nour... but everyone in town knows the mosque has never seen him at Fajr.`,SAAD);
 return say(`That's Abololy, the strongest man in Nour. He lifts from morning till night!`,SAAD)}});

/* ---------- the encounters ---------- */
async function hamzaDots(){emote('me','...',1600);await say(`. . .`,`Hamza`)}
async function qassimTalk(){const f=G.f;f.qasMet=1;
 if(f.qasFajr){if(G.map==='mosque')return say(`As-salamu 'alaykum, little brother! The blanket didn't win today!`,QAS);
  return say(pick([`Fajr first, then the barbell! Every rep feels lighter now.`,`See you at Fajr tomorrow, champion. Don't let your blanket win!`]),QAS)}
 if(f.qasN>=4)return say(`(Abololy scratches his head.) A blanket... heavier than my barbell? Hmph. Strange kid.`,QAS);
 const fresh=!f.qasN||f.qasVisit!==f.soukVisit||qT()-(f.qasT||0)>=45;
 if(!fresh)return say(`(Abololy is counting his reps and doesn't even look at you.) "Forty-one... forty-two... forty-three..."`,QAS);
 f.qasN=(f.qasN||0)+1;f.qasVisit=f.soukVisit;f.qasT=qT();
 if(f.qasN===1){await say(`Ha! Look at these arms, little one. MashaAllah — one hundred and eighty kilos! Nobody in Nour lifts like Abololy!`,QAS);await hamzaDots();return}
 if(f.qasN===2){await say(`You again? With those spaghetti arms you couldn't even lift my towel! Hahaha!`,QAS);await hamzaDots();return}
 if(f.qasN===3){await say(`Strength is everything, kid. Nothing is too heavy for Abololy — NOTHING!`,QAS);await hamzaDots();
  await say(`(Behind Hamza, a boy whispers: "Nothing too heavy... except getting up for Fajr. Everyone knows he never comes.")`);return}
 /* the fourth time, Hamza answers */
 await say(`Back again, little one? Come to admire the champion?`,QAS);
 await say(`Lifting weights is good, Abololy — a strong body is a blessing from Allah. The Prophet ﷺ said: "The strong believer is better and more beloved to Allah than the weak believer, and in both there is good." (Muslim 2664)`,`Hamza`);
 await say(`Exactly! So I am the best believer in Nour! Hahaha!`,QAS);
 await say(`But do you know what is heavier than your barbell? Getting out of a warm bed for Fajr, on a cold winter morning...`,`Hamza`);
 emote('qassim','?',2000);await say(`Heavier than one hundred and eighty kilos?! A... blanket? What are you talking about, kid?`,QAS);
 await say(`Hamza just smiles and walks away, leaving Abololy scratching his head.`);
 f.qasDream=1;imanAdd(1,`giving advice with wisdom`)}

/* ---------- the dream: lifting the blanket ---------- */
const QD={};
function qDream(t){const D=QD,O='#2b2135';
 /* the room, at night */
 const gr=g.createLinearGradient(0,0,0,144);gr.addColorStop(0,'#1c2147');gr.addColorStop(1,'#2e2a52');g.fillStyle=gr;g.fillRect(0,0,160,144);
 /* the window: freezing pre-dawn sky, snow and the minaret */
 g.fillStyle='#6b5a48';g.fillRect(110,16,40,34);const wg=g.createLinearGradient(0,18,0,48);wg.addColorStop(0,'#1a2558');wg.addColorStop(1,'#5a6aa0');g.fillStyle=wg;g.fillRect(112,18,36,30);
 g.fillStyle='#141a3a';g.fillRect(132,28,6,20);g.fillRect(131,26,8,3);g.fillRect(134,22,2,4);g.fillStyle='#ffd84a';g.fillRect(134,31,2,2);
 g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<14;i++){const sx=112+((i*13+t*.01)%36),sy=18+((i*17+t*.018)%30);g.fillRect(sx,sy,1,1)}
 g.fillStyle='rgba(220,235,255,.5)';g.beginPath();g.moveTo(112,18);g.lineTo(119,18);g.lineTo(112,25);g.fill();g.beginPath();g.moveTo(148,48);g.lineTo(141,48);g.lineTo(148,41);g.fill();
 g.fillStyle='#6b5a48';g.fillRect(129,18,1.5,30);g.fillRect(112,32,36,1.5);
 /* the room is drawn higher, so the dialogue box does not hide the bed */
 g.save();g.translate(0,-26);g.fillStyle='#4a3a32';g.fillRect(0,106,160,64);g.fillStyle='#3d2f28';for(let x=0;x<160;x+=14)g.fillRect(x,106,1,64);
 /* dumbbells on the floor */
 for(const dx of [12,26]){g.fillStyle='#9a98a6';g.fillRect(dx,118,8,1.6);g.fillStyle='#3d3b48';g.fillRect(dx-1,115.5,3,6.6);g.fillRect(dx+6,115.5,3,6.6)}
 /* the bed */
 g.fillStyle='#6b4a2f';g.fillRect(26,100,96,9);g.fillRect(26,92,5,22);g.fillRect(117,98,5,16);g.fillStyle='#e9e4d8';g.fillRect(31,98,86,4);
 g.fillStyle='#f6f3ea';g.beginPath();g.ellipse(42,96,10,4.4,0,0,7);g.fill();
 /* how far he is up: 0 lying, 1 sitting with the blanket overhead */
 if(D.phase==='lift'&&D.p<1){const now=clock;D.p=Math.max(0,D.p-(now-(D.lt||now))/1000*.06);D.lt=now}
 const e=D.phase==='free'||D.phase==='stand'?1:Math.min(1,D.p),hipX=66,hipY=99,a=Math.PI+e*Math.PI/2,c=Math.cos(a),s=Math.sin(a);
 const sx=hipX+15*c,sy=hipY+15*s,hx=hipX+21*c,hy=hipY+21*s,Hx=sx+7*e,Hy=sy-4-12*e;
 const spr=ABO.d_sleep,up=D.phase==='free'||D.phase==='stand';let sx2=0,sy2=0;
 if(spr){const k=up?null:D.eyes?(e>.55?'d_wake2':'d_wake'):'d_sleep',c=k&&ABO[k];
  if(c){const bw=c.width,bh=c.height;g.drawImage(c,30,101-bh,bw,bh);sx2=30+bw*.42+8*e;sy2=101-bh*.5-30*e}}
 if(!spr){
 /* legs under the blanket */
 g.lineCap='round';g.strokeStyle='#8d8f99';g.lineWidth=6;g.beginPath();g.moveTo(hipX,hipY);g.lineTo(112,101);g.stroke();
 /* torso and head */
 g.strokeStyle=O;g.lineWidth=14;g.beginPath();g.moveTo(hipX,hipY);g.lineTo(sx,sy);g.stroke();g.strokeStyle='#b8342e';g.lineWidth=12.6;g.beginPath();g.moveTo(hipX,hipY);g.lineTo(sx,sy);g.stroke();
 g.fillStyle=O;g.beginPath();g.arc(hx,hy,5.2,0,7);g.fill();g.fillStyle='#c98d62';g.beginPath();g.arc(hx,hy,4.6,0,7);g.fill();
 g.save();g.translate(hx,hy);g.rotate(a+Math.PI/2);g.fillStyle='#1a1414';g.beginPath();g.arc(0,-.6,4.1,Math.PI*1.05,Math.PI*1.95);g.fill();
 g.beginPath();g.moveTo(-3.8,.6);g.quadraticCurveTo(0,6,3.8,.6);g.lineTo(2.8,1.4);g.quadraticCurveTo(0,3.2,-2.8,1.4);g.fill();
 g.fillStyle=O;if(D.eyes){g.fillRect(-2.2,-1.2,1.1,1.3);g.fillRect(1.1,-1.2,1.1,1.3)}else{g.fillRect(-2.6,-.6,1.7,.5);g.fillRect(.9,-.6,1.7,.5)}g.restore();
 }
 /* the warm blanket, held by his hands — or flying away */
 let Fx=118,Fy=100,bx=spr?sx2:Hx,by=spr?sy2:Hy,rot=0,al=1;
 if(D.phase==='free'||D.phase==='stand'){const k=Math.min(1,(clock-D.flyT)/1100);bx+=k*80;by-=k*30+Math.sin(k*3)*8;Fx+=k*70;Fy-=k*60;al=1-k}
 if(al>0&&spr&&!up){const mid=(bx+Fx)/2,cy=Math.min(by,Fy)-6*e-2;
  g.fillStyle=O;g.beginPath();g.moveTo(bx-1,by-1);g.quadraticCurveTo(mid,cy-1,Fx+1,Fy-1);g.lineTo(Fx+1,103);g.lineTo(bx-1,103);g.closePath();g.fill();
  const bg2=g.createLinearGradient(bx,by,Fx,103);bg2.addColorStop(0,'#e0823a');bg2.addColorStop(1,'#b5502a');g.fillStyle=bg2;
  g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(mid,cy,Fx,Fy);g.lineTo(Fx,102);g.lineTo(bx,102);g.closePath();g.fill();
  g.fillStyle='rgba(255,230,160,.5)';for(let i=0;i<5;i++)for(let j=0;j<2;j++){const px=bx+(Fx-bx)*(i+.5)/5,py=(by+Fy)/2+4+j*5-4*e;if(py<101)g.fillRect(px-1,py,2,2)}
  g.fillStyle='#f4e2c4';g.fillRect(bx,by-.5,1.4,102-by)}
 else if(al>0){g.globalAlpha=al;g.fillStyle=O;g.beginPath();g.moveTo(bx-1,by-1);g.quadraticCurveTo((bx+Fx)/2,Math.min(by,Fy)-6*e+(1-e)*-2,Fx+1,Fy-1);g.lineTo(Fx+1,Fy+7);g.quadraticCurveTo((bx+Fx)/2,Math.min(by,Fy)+4,bx-1,by+7);g.closePath();g.fill();
  const bg=g.createLinearGradient(bx,by,Fx,Fy);bg.addColorStop(0,'#e0823a');bg.addColorStop(1,'#c0582a');g.fillStyle=bg;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((bx+Fx)/2,Math.min(by,Fy)-6*e+(1-e)*-2,Fx,Fy);g.lineTo(Fx,Fy+6);g.quadraticCurveTo((bx+Fx)/2,Math.min(by,Fy)+4,bx,by+6);g.closePath();g.fill();
  g.fillStyle='rgba(255,230,160,.55)';for(let i=1;i<6;i++){const px=bx+(Fx-bx)*i/6,py=by+(Fy-by)*i/6-3*e;g.fillRect(px-1,py+1,2,2)}g.globalAlpha=1}
 /* standing up after the dream lift: the flexing strongman beside the bed */
 if(spr&&up&&ABO.d_flex){const c=ABO.d_flex,w=c.width*.6,h=c.height*.6;g.drawImage(c,74-w/2,110-h,w,h)}
 /* arms */
 if(!spr){const up=D.phase==='free'||D.phase==='stand',ends=up?[[sx-7,sy-12],[sx+8,sy-13]]:[[Hx,Hy]];
  for(const [ax,ay] of ends){const ex=up?(sx+ax)/2+(ax<sx?-4:4):(sx+ax)/2+2,ey=up?sy+1:(sy+ay)/2+1;
   g.strokeStyle=O;g.lineWidth=5.4;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(ax,ay);g.stroke();
   g.strokeStyle='#c98d62';g.lineWidth=4.2;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.lineTo(ax,ay);g.stroke();
   g.fillStyle='#c98d62';g.beginPath();g.arc(ax,ay,2.4,0,7);g.fill()}}
 /* snoring */
 if(!D.eyes){g.fillStyle='#fff';g.font='bold 7px sans-serif';const z=Math.floor(t/500)%3,zx=spr?40:hx,zy=spr?70:hy;g.fillText('z'.repeat(z+1),zx+4+z*3,zy-6-z*4)}
 /* Hamza, the visitor from another dream, glowing softly */
 const L=playerLook(),hc=charImg(L,'left',false,0);if(hc){const rg=g.createRadialGradient(138,92,2,138,92,16);rg.addColorStop(0,'rgba(255,240,180,.45)');rg.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=rg;g.fillRect(120,72,36,40);g.drawImage(hc,130,82,hc.width/2,hc.height/2)}
 g.restore();
 /* the dream haze around the edges */
 const vg=g.createRadialGradient(80,72,40,80,72,100);vg.addColorStop(0,'rgba(120,80,180,0)');vg.addColorStop(1,'rgba(150,110,220,.55)');g.fillStyle=vg;g.fillRect(0,0,160,144);
 g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<10;i++){const px=(i*41+t*.006)%160,py=6+(i*29)%40+Math.sin(t/700+i)*2;g.fillRect(px,py,1,1)}
 /* the call to prayer */
 if(D.adh){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(8,6,98,30);g.strokeStyle=O;g.lineWidth=.8;g.strokeRect(8,6,98,30);g.beginPath();g.moveTo(106,22);g.lineTo(116,26);g.lineTo(106,28);g.fillStyle='rgba(255,255,255,.95)';g.fill();
  g.fillStyle=O;g.textAlign='center';g.font='bold 7.5px Cairo, sans-serif';g.fillText('الصلاة خير من النوم',57,15);g.font='italic 5px sans-serif';g.fillText('As-salatu khayrun mina-n-nawm',57,23);
  g.font='5px sans-serif';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(`Prayer is better than sleep`),57,31);g.direction='ltr';g.textAlign='left'}
 /* the mini-game */
 if(D.phase==='lift'){g.fillStyle='rgba(43,33,53,.88)';g.fillRect(0,116,160,28);
  g.fillStyle='#fff';g.font='bold 6px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(`Lift the blanket! Press A and B in turn`),80,124);g.direction='ltr';
  g.fillStyle='#463a55';g.fillRect(20,128,120,5);g.fillStyle=D.p>.66?'#7bd389':D.p>.33?'#ffd84a':'#e07a5f';g.fillRect(20,128,120*D.p,5);g.strokeStyle='#fff';g.lineWidth=.6;g.strokeRect(20,128,120,5);
  const next=D.last==='a'?'b':'a',pulse=1+Math.sin(clock/90)*.12;
  for(const [k,bx2] of [['a',64],['b',96]]){const on=k===next;g.fillStyle=on?'#c9374b':'#5c4f6b';g.beginPath();g.arc(bx2,139,(on?4.2*pulse:3.6),0,7);g.fill();g.fillStyle='#fff';g.font='bold 5px sans-serif';g.fillText(k.toUpperCase(),bx2,140.8)}
  g.font='4px sans-serif';g.fillStyle='#cfc7dd';g.fillText('(Z / X)',80,140.5);
  if(D.wrongT&&clock-D.wrongT<700){g.fillStyle='#ffd84a';g.font='bold 6px sans-serif';g.fillText(tr(`A, then B, then A...!`),80,112)}g.textAlign='left'}
 if(D.grunt&&clock-D.gruntT<1300){g.fillStyle='#fff';g.font='bold 7px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(tr(D.grunt),spr?60:hx,spr?36:hy-36);g.direction='ltr';g.textAlign='left'}
 if(D.fadeT){g.fillStyle=`rgba(235,225,255,${Math.min(.85,(clock-D.fadeT)/2500)})`;g.fillRect(0,0,160,144)}}
async function liftGame(){const D=QD;D.p=0;D.last=null;D.lt=clock;D.phase='lift';D.g1=D.g2=0;
 if(window.__TEST){D.p=1;return}
 for(;;){const k=await waitKey();if(k!=='a'&&k!=='b')continue;
  if(k===D.last){D.wrongT=clock;sfx('blip');continue}
  D.last=k;D.p=Math.min(1,D.p+.05);sfx('sel');
  if(D.p>.35&&!D.g1){D.g1=1;D.grunt=`Hnngh!`;D.gruntT=clock}
  if(D.p>.7&&!D.g2){D.g2=1;D.grunt=`Bismillah!`;D.gruntT=clock}
  if(D.p>=1)return}}
async function qassimDream(){const D=QD;Object.assign(D,{phase:'sleep',p:0,eyes:0,adh:0,fadeT:0,grunt:''});
 await fadeOut();setCut(qDream);await fadeIn();
 await say(`That night, Hamza falls asleep... and finds himself walking softly into someone else's dream.`);
 await say(`It's Abololy's dream! The strongman is fast asleep under a thick, warm blanket. Outside, the winter night is freezing.`);
 D.adh=1;sfx('chime');await wt(1200);
 await say(`From the minaret, the call to Fajr rises through the cold: "As-salatu khayrun mina-n-nawm!" — Prayer is better than sleep!`);
 D.adh=0;D.eyes=1;await say(`Mmm... Fajr... It's so cold... just five more minutes...`,QAS);
 hideDlg();D.phase='lift';for(let i=0;i<=10;i++){D.p=.18*Math.sin(i/10*Math.PI);D.lt=clock;await wt(70)}D.phase='sleep';D.p=0;sfx('no');
 await say(`Hnngh! I lift one hundred and eighty kilos... but this blanket... is too... HEAVY!`,QAS);
 await say(`Come on, Abololy! I'll help you! Press A and B, one after the other, as fast as you can!`,`Hamza`);
 hideDlg();await liftGame();
 D.phase='free';D.flyT=clock;sfx('ok');await wt(1300);D.phase='stand';
 await say(`Bismillah! I'm up! I'm UP!`,QAS);
 await say(`Now I understand: lifting a warm blanket to go to Fajr is harder than lifting weights...`,QAS);
 D.fadeT=clock;await wt(1500);await say(`The dream begins to fade...`);
 G.f.qasDreamt=1}

/* the night: sleepNight calls nightDream() between falling asleep and waking up */
{const _nd=nightDream;nightDream=async function(){await _nd();if(G.f.qasDream&&!G.f.qasDreamt)await qassimDream()}}

/* ---------- the morning: Fajr at the mosque, and Abololy is there ---------- */
async function qassimFajr(){const f=G.f;
 await say(`Hamza remembers his dream and jumps out of bed — no blanket can hold him down today! He makes wudu and hurries through the cold to the mosque.`);
 await fadeOut();loadMap('mosque',6,7,'up');refreshNpcs(true);await fadeIn();
 const st={place:'mosque',rows:3,pose:'stand',an:{},gap:1,cap:RAW(pName('fajr')),qassim:1};
 await fadeOut();setCut(rowsScene(st));await fadeIn();
 await say(`In the row, right next to Hamza, stands someone very, very broad...`);
 await playRows(st,rakahSeq(2));
 await fadeOut();setCut(null);f.qasFajr=1;refreshNpcs(true);await fadeIn();
 f['cfajr'+gameNow().toDateString()]=1;
 emote('qassim','!',1400);emote('me','heart',2200);sfx('heal');
 await say(`It's Abololy!`);
 await say(`Hamza! I had the strangest dream... This morning, when I heard "as-salatu khayrun mina-n-nawm", I threw off my blanket — Bismillah — and here I am!`,QAS);
 await say(`Alhamdulillah! I'm so happy for you, Abololy!`,`Hamza`);
 await say(`The heaviest lift of my life, little brother — and the best one. See you tomorrow at Fajr?`,QAS);
 await say(`In sha' Allah — every day!`,`Hamza`);
 await say(`The Prophet ﷺ said: "Whoever prays Fajr is under the protection of Allah." (Muslim 657)`);
 imanAdd(3,`helping a brother come back to Fajr`)}
{const _sn=sleepNight;sleepNight=async function(){await _sn();if(G.f.qasDreamt&&!G.f.qasFajr)await qassimFajr()}}

/* ---------- objectives ---------- */
{const _o=objectives;objectives=function(){const o=_o(),f=G.f;if(G.ch<2||f.qasFajr)return o;
 if(f.qasDream&&!f.qasDreamt)o.push('Abololy looked puzzled... Get a good night\'s sleep tonight.');
 else if(!f.qasN)o.push('Side quest: someone is lifting weights at the street gym, north of the souk.');
 else if(f.qasN<4)o.push('Side quest: visit Abololy at the street gym again.');
 return o}}
