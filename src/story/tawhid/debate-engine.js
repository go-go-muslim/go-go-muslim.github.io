/* src/story/tawhid/debate-engine.js
   The forest debate (ruqyah battle) engine.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- the debate / ruqyah battle ---------- */
function debateScene(st){return t=>{
 if(st.bg==='forest'){g.fillStyle='#0d1f17';g.fillRect(0,0,160,144);for(let i=0;i<9;i++){g.fillStyle='#132a1f';g.beginPath();g.moveTo(i*20-6,96);g.lineTo(i*20+6,10+(i%3)*8);g.lineTo(i*20+18,96);g.fill()}
  g.fillStyle='rgba(255,150,60,.12)';g.beginPath();g.arc(120,80,50,0,7);g.fill()}
 else if(st.bg==='shrine'&&IMG.darihBg)g.drawImage(IMG.darihBg,0,0,160,144);
 else{const gr=g.createLinearGradient(0,0,0,96);gr.addColorStop(0,'#bfe3ff');gr.addColorStop(1,'#f1e2c3');g.fillStyle=gr;g.fillRect(0,0,160,144);g.drawImage(SP.qubba,96,4,52,59);g.fillStyle='#e0c69a';g.fillRect(0,62,160,34)}
 /* foe */
 const fl=st.foe.look,sh=st.hitFoe>clock?Math.sin(clock/30)*2:0;const fc=charImg(fl,'down',false,0);if(fc){g.drawImage(fc,110-fc.width*.55+sh,62-fc.height*1.1,fc.width*1.1,fc.height*1.1)}
 if(st.ally){const ac=charImg(st.ally,'up',false,0);if(ac)g.drawImage(ac,6,76-ac.height*.9,ac.width*.9,ac.height*.9)}
 const pc=charImg(playerLook(),'up',false,0),sh2=st.hitMe>clock?Math.sin(clock/30)*2:0;if(pc)g.drawImage(pc,28+sh2,96-pc.height*1.25,pc.width*1.25,pc.height*1.25);
 /* bars */
 const bar=(x,y,w,v,c,lab)=>{g.fillStyle='rgba(30,20,40,.8)';g.fillRect(x-1,y-1,w+2,9);g.fillStyle='#444';g.fillRect(x,y+4,w,3);g.fillStyle=c;g.fillRect(x,y+4,w*Math.max(0,v)/100,3);g.fillStyle='#fff';g.font='bold 4px sans-serif';g.fillText(tr(lab),x+1,y+3)};
 bar(4,4,62,st.foeHP,'#b04ad0',st.foeBar);bar(94,84,62,st.conv,'#ffd84a',`Conviction`);
 g.fillStyle='#fff';g.font='bold 5px sans-serif';g.fillText(tr(st.foe.name),4,20);
 /* effects */
 for(const f of st.fx){const k=(clock-f.t0)/f.d;if(k<0||k>1)continue;
  if(f.k==='beam'){g.save();g.globalAlpha=1-k*.6;g.strokeStyle='#ffe27a';g.lineWidth=3*(1-k)+1;g.beginPath();g.moveTo(46,58);g.lineTo(108,38);g.stroke();for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#ffd84a';g.fillRect(46+62*((k+i/8)%1),58-20*((k+i/8)%1)+Math.sin(i+clock/60)*3,1.5,1.5)}
   g.globalAlpha=1;g.fillStyle='#ffd84a';g.font='bold 8px serif';g.textAlign='center';g.fillText('﴿ '+(f.ref||'')+' ﴾',80,30-k*10);g.textAlign='left';g.restore()}
  if(f.k==='smoke'){for(let i=0;i<6;i++){const p=(k+i/6)%1;g.fillStyle=`rgba(${f.c||'90,40,110'},${.5*(1-p)})`;g.beginPath();g.arc(108-62*p,40+18*p+Math.sin(i*2+clock/90)*4,4+p*6,0,7);g.fill()}}
  if(f.k==='flash'){g.fillStyle=`rgba(255,255,230,${.7*(1-k)})`;g.fillRect(0,0,160,144)}}}}
async function debate(cfg){const st={foeHP:100,conv:100,bg:cfg.bg,foe:cfg.foe,ally:cfg.ally,foeBar:cfg.foeBar,fx:[],hitFoe:0,hitMe:0};
 await fadeOut();setCut(debateScene(st));await fadeIn();sfx('lvl');shake(400,3);
 for(const l of cfg.intro)await say(l[0],l[1]);
 let r=0;for(;;){const R0=cfg.rounds[r%cfg.rounds.length];r++;
  await say(R0.claim,cfg.foe.name);st.fx.push({k:'smoke',t0:clock,d:900,c:R0.c});st.hitMe=clock+400;sfx('hit');st.conv=Math.max(0,st.conv-6);await sleep(500);
  const opts=window.__TEST?R0.opts.slice():shuffle(R0.opts.slice());const i=await ask(`Your answer:`,opts.map(o=>o[3]||o[0]));const o=opts[i];
  if(o[1]==='proof'){const dmg=Math.round((R0.dmg||24)*(0.8+(G.iman==null?50:G.iman)/250));st.fx.push({k:'beam',t0:clock,d:1100,ref:R0.ref});st.fx.push({k:'flash',t0:clock+350,d:400});setTimeout(()=>{st.hitFoe=clock+500;shake(300,2)},350);sfx('ok');
   await say(o[0],'Hamza');st.foeHP=Math.max(0,st.foeHP-dmg);if(R0.react)await say(R0.react,cfg.foe.name)}
  else if(o[1]==='insult'){sfx('no');G.mistakes++;st.conv=Math.max(0,st.conv-18);await say(`Hamza raises his voice... but anger convinces no one. "Invite to the way of your Lord with wisdom and good instruction." (16:125)`)}
  else{sfx('no');G.mistakes++;st.conv=Math.max(0,st.conv-12);await say(`That doesn't answer what he said. Think: which proof fits his claim?`)}
  if(st.foeHP<=0){sfx('lvl');await sleep(300);await fadeOut();setCut(null);await fadeIn();return true}
  if(st.conv<=0){await fadeOut();setCut(null);await fadeIn();return false}}}
