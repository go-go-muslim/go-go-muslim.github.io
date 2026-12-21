/* src/lessons/prayer-figure.js
   The illustrated praying figure, postures, qibla compass and sky.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   SALAT TRAINING — illustrated positions, highlights and challenges
   ===================================================================== */
const POSE={
 stand:{toe:[77,88],heel:[67,88],ankle:[68,85],knee:[69,68],hip:[69,52],neck:[70,29],head:[72,20],sh:[70,32],el:[70,44],wr:[71,55],ha:[0,0]},
 qiyam:{toe:[77,88],heel:[67,88],ankle:[68,85],knee:[69,68],hip:[69,52],neck:[70,29],head:[72,20],sh:[70,32],el:[69,45],wr:[78,41],ha:[.3,0]},
 takbir:{toe:[77,88],heel:[67,88],ankle:[68,85],knee:[69,68],hip:[69,52],neck:[70,29],head:[72,20],sh:[70,32],el:[77,38],wr:[77,25],ha:[.1,0]},
 ruku:{toe:[77,88],heel:[67,88],ankle:[68,85],knee:[69,68],hip:[66,52],neck:[90,50],head:[97,51],sh:[87,52],el:[79,60],wr:[71,66],ha:[.55,0]},
 sujud:{toe:[55,88],heel:[50,80],ankle:[52,82],knee:[68,86],hip:[60,69],neck:[87,76],head:[95,81],sh:[83,75],el:[75,79.5],wr:[79.5,87],ha:[1.8,0]},
 jalsa:{toe:[52,87],heel:[58,85],ankle:[60,86],knee:[86,85],hip:[64,77],neck:[67,53],head:[69,44],sh:[67,56],el:[70,68],wr:[83,78],ha:[.3,0]},
};
POSE.itidal=POSE.stand;POSE.tash=POSE.jalsa;POSE.taslim=POSE.jalsa;
/* bad postures used in the "spot the mistake" challenges */
POSE.rukuRound={...POSE.ruku,neck:[86,58],head:[90,66],sh:[84,59],el:[78,64],wr:[71,67],ha:[1.1,0]};
POSE.rukuHigh={...POSE.ruku,hip:[68,52],neck:[82,32],head:[87,25],sh:[80,35],el:[78,48],wr:[72,62],ha:[-.05,0]};
/* PR.dress: 'casual' = Hamza's everyday blue shirt and trousers; 'qamis' = white qamis and kufi (from the qibla step on) */
const PR={pose:'stand',from:null,t0:0,dur:1,hl:[],title:'',sub:'',view:'fig',opt:{},extra:null,dress:'qamis'};
const lerp=(a,b,k)=>a+(b-a)*k;
function poseNow(){const P2=POSE[PR.pose];if(!PR.from||!PR.from.ha)return P2;const k=Math.min(1,(clock-PR.t0)/PR.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const o={};for(const j in P2)o[j]=[lerp(PR.from[j][0],P2[j][0],e),lerp(PR.from[j][1],P2[j][1],e)];return o}
async function toPose(p,ms=700){PR.from=poseNow();PR.pose=p;PR.t0=clock;PR.dur=ms;await sleep(ms+60);PR.from=null}
const ROBE='#f2ede2',ROBED='#d9d0bf',SKIN='#e6b088',SKIND='#c98c66',OUT='#3d2b25',KUFI='#ffffff';
function limb(pts,w,col,out){g.lineCap='round';g.lineJoin='round';g.strokeStyle=out||OUT;g.lineWidth=w+1.6;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.stroke()}
function dot(p,r,col){g.fillStyle=OUT;g.beginPath();g.arc(p[0],p[1],r+.8,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill()}
/* draw the praying figure (side view, facing right = towards the qibla) */
function drawFigure(J,o={}){const off=(p,dx,dy)=>[p[0]+dx,p[1]+dy],q=(o.dress||PR.dress)!=='casual';
 const TOP=q?ROBE:'#6493bd',TOPD=q?ROBED:'#46719a',LEG=q?ROBE:'#46536f',LEGD=q?ROBED:'#343f57',FOOT=q?'#9c7a62':'#e6b088';
 /* far (left) side first, a little darker */
 limb([off(J.hip,-1,0),off(J.knee,-2,0),off(J.ankle,-2,0)],8,LEGD);limb([off(J.ankle,-2,0),off(J.toe,-2,0)],3,q?'#8a6a55':SKIND);
 limb([off(J.sh,-2,0),off(J.el,-2,0),off(J.wr,-2,0)],5,TOPD);dot(off(J.wr,-2,0),2.3,SKIND);
 /* torso + near leg */
 limb([J.hip,J.knee,J.ankle],8.5,LEG);limb([J.hip,J.neck],13,TOP);
 if(!q){g.strokeStyle='#46719a';g.lineWidth=.8;g.beginPath();g.moveTo(...J.hip);g.lineTo(...J.neck);g.stroke()}
 limb([J.heel||J.ankle,J.toe],3.2,FOOT);
 /* head, turned with the pose (J.ha): facing right = towards the qibla; in sujud it is turned
    down so the forehead and the nose both rest on the floor */
 const h=J.head,turn=o.turn||0,ang=J.ha?J.ha[0]:0;g.save();g.translate(h[0],h[1]);g.rotate(turn?0:ang);
 dot([0,0],7,SKIN);
 g.fillStyle=q?'#3a2a20':'#8f5539';g.beginPath();g.arc(-1.2,.6,6.6,Math.PI*.55,Math.PI*1.25);g.fill();
 if(q){g.fillStyle=KUFI;g.beginPath();g.arc(0,-1.4,7,Math.PI*1.05,Math.PI*1.95);g.closePath();g.fill();g.strokeStyle=OUT;g.lineWidth=.6;g.stroke()}
 else{g.fillStyle='#8f5539';g.beginPath();g.arc(0,-1,7.1,Math.PI*1.02,Math.PI*1.9);g.closePath();g.fill();g.fillStyle='#6e3f2a';g.fillRect(-3,-6.6,3,.8)}
 g.fillStyle=OUT;
 if(turn){g.fillRect(1,.2,1.3,1.6);g.fillRect(-3,.2,1.3,1.6);g.fillStyle=SKIND;g.fillRect(-.6,2.6,1.2,1.2)}
 else{g.fillRect(3.6,-.4,1.3,1.6);g.fillStyle=SKIND;g.fillRect(4.4,4.4,1.8,.7);
  /* the nose: a clear bump on the profile */
  g.fillStyle=SKIN;g.strokeStyle=OUT;g.lineWidth=.55;g.beginPath();g.moveTo(6.4,-1);g.lineTo(9.4,2.4);g.lineTo(6.4,3.4);g.closePath();g.fill();g.stroke();
  g.fillStyle=SKIN;g.fillRect(5.2,-.8,1.6,4)}
 g.restore();
 /* near (right) arm */
 limb([J.sh,J.el,J.wr],5.4,TOP);
 if(o.hand==='open'){g.fillStyle=OUT;g.fillRect(J.wr[0]-1.9,J.wr[1]-4.5,3.8,7);g.fillStyle=SKIN;g.fillRect(J.wr[0]-1.2,J.wr[1]-3.8,2.4,5.6)}
 else if(o.hand==='flat'){g.fillStyle=OUT;g.beginPath();g.ellipse(J.wr[0]+1,J.wr[1],4.2,1.6,0,0,7);g.fill();g.fillStyle=SKIN;g.beginPath();g.ellipse(J.wr[0]+1,J.wr[1],3.4,1,0,0,7);g.fill()}
 else if(o.finger)pointHand(J.wr[0]+.6,J.wr[1]-.4,{a:-.22,r:2.4,skin:SKIN,out:OUT});
 else dot(J.wr,2.5,SKIN);
}
function prBackdrop(){const gr=g.createLinearGradient(0,0,0,90);gr.addColorStop(0,'#f6ead4');gr.addColorStop(1,'#e8d3b2');g.fillStyle=gr;g.fillRect(0,0,160,144);
 g.fillStyle='#d9bf96';g.fillRect(0,62,160,30);g.fillStyle='#caa97c';g.fillRect(0,62,160,1.5);
 /* mihrab on the right = qibla */
 g.fillStyle='#c9a24a';g.beginPath();g.moveTo(128,92);g.lineTo(128,44);g.quadraticCurveTo(141,24,154,44);g.lineTo(154,92);g.fill();
 g.fillStyle='#2f6e5a';g.beginPath();g.moveTo(131,92);g.lineTo(131,46);g.quadraticCurveTo(141,30,151,46);g.lineTo(151,92);g.fill();
 g.fillStyle='#e8c25a';g.font='bold 5px sans-serif';g.textAlign='center';g.fillText('القبلة',141,56);g.textAlign='left';
 /* prayer rug */
 g.fillStyle='#1f5a3b';g.fillRect(30,89,90,5);g.fillStyle='#2f7a4f';g.fillRect(32,89.6,86,3.6);g.fillStyle='#e0b050';for(let x=34;x<116;x+=6)g.fillRect(x,90.8,2,1);
 g.fillStyle='#8a6a4a';g.fillRect(0,92,160,52)}
function prHighlights(){if(!PR.hl.length)return;const pulse=1+Math.sin(clock/180)*.12;
 g.save();g.fillStyle='rgba(15,12,30,.28)';g.beginPath();g.rect(0,0,160,144);for(const h of PR.hl){g.moveTo(h.x+h.r*pulse,h.y);g.arc(h.x,h.y,h.r*pulse,0,Math.PI*2)}g.fill('evenodd');
 for(const h of PR.hl){g.strokeStyle='#ffd84a';g.lineWidth=1.3;g.beginPath();g.arc(h.x,h.y,h.r*pulse,0,7);g.stroke();
  if(h.label){const t=tr(h.label);g.font='bold 5px sans-serif';const w=g.measureText(t).width+4;let lx=h.lx!=null?h.lx:h.x-w/2,ly=h.ly!=null?h.ly:h.y-h.r-8;lx=Math.max(1,Math.min(159-w,lx));g.fillStyle='#ffd84a';g.fillRect(lx,ly,w,7);g.fillStyle='#2b2135';g.fillText(t,lx+2,ly+5.4)}}
 g.restore()}
function prRibbon(){if(!PR.title)return;g.fillStyle='rgba(43,33,53,.88)';g.fillRect(0,0,160,PR.sub?17:10);g.fillStyle='#ffd84a';g.font='bold 6px sans-serif';g.textAlign='center';g.fillText(tr(PR.title),80,7.5);
 if(PR.sub){g.fillStyle='#fff';g.font='5px sans-serif';g.fillText(tr(PR.sub),80,14.5)}g.textAlign='left'}
function prScene(){return t=>{prBackdrop();
 if(PR.view==='fig'){g.save();g.translate(80,90);g.scale(.95,.95);g.translate(-76,-88);drawFigure(poseNow(),PR.opt);g.restore()}
 else if(PR.extra)PR.extra(t);
 prHighlights();prRibbon()}}
/* highlight helper: positions are given in figure space -> convert to screen */
const FS=p=>[80+(p[0]-76)*.95,90+(p[1]-88)*.95];
function hl(list){PR.hl=list.map(h=>{const [x,y]=FS(h.p);return Object.assign({x,y,r:h.r||5},h)})}

/* ---------- close-up illustrations for the multiple-choice pictures ---------- */
function chestHands(x,y,v){/* v: 0 right over left (correct) · 1 left over right · 2 arms crossed high on the shoulders */
 g.fillStyle=ROBE;g.strokeStyle=OUT;g.lineWidth=.8;g.beginPath();g.roundRect?g.roundRect(x-12,y-4,24,30,5):g.rect(x-12,y-4,24,30);g.fill();g.stroke();
 dot([x,y-9],6,SKIN);g.fillStyle=KUFI;g.beginPath();g.arc(x,y-10.5,6,Math.PI,0);g.fill();g.fillStyle=OUT;g.fillRect(x-2.5,y-9,1.1,1.3);g.fillRect(x+1.5,y-9,1.1,1.3);
 const arm=(a,b,c)=>limb([a,b,c],4,ROBED);
 /* the person's RIGHT hand is on the viewer's LEFT */
 const R=[[x-11,y],[x-9,y+12],[x+3,y+9]],L=[[x+11,y],[x+9,y+12],[x-3,y+10]];
 if(v===2){arm([x-11,y],[x-4,y+6],[x+7,y-1]);arm([x+11,y],[x+4,y+7],[x-7,y-1]);dot([x+7,y-1],2.4,SKIN);dot([x-7,y-1],2.4,SKIN);
  g.font='bold 4px sans-serif';g.fillStyle=OUT;g.fillText(tr('R'),x+5,y-5);g.fillText(tr('L'),x-9,y-5);return}
 const top=v===0?R:L,bot=v===0?L:R;arm(...bot);dot(bot[2],2.6,SKIND);arm(...top);dot(top[2],2.8,SKIN);
 g.font='bold 4px sans-serif';g.fillStyle='#b03030';g.fillText(tr('R'),R[2][0]-1,R[2][1]-3.5);g.fillStyle='#3050b0';g.fillText(tr('L'),L[2][0]-1,L[2][1]+6.5)}
function kneeHand(x,y,v){/* v: 0 index finger pointing (correct) · 1 all fingers spread · 2 thumb up */
 g.fillStyle=ROBE;g.strokeStyle=OUT;g.lineWidth=.8;g.beginPath();g.ellipse(x,y+8,14,6,0,0,7);g.fill();g.stroke();
 g.fillStyle=OUT;g.beginPath();g.ellipse(x,y+3,7,5,0,0,7);g.fill();g.fillStyle=SKIN;g.beginPath();g.ellipse(x,y+3,6.2,4.2,0,0,7);g.fill();
 const fing=(ax,ay,bx,by,w=1.9)=>{g.strokeStyle=OUT;g.lineCap='round';g.lineWidth=w+1.2;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();g.strokeStyle=SKIN;g.lineWidth=w;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke()};
 if(v===0){g.fillStyle=SKIN;g.beginPath();g.ellipse(x,y+3,6.2,4.2,0,0,7);g.fill();pointHand(x-.5,y+2.2,{a:-.25,r:4.4,skin:SKIN,out:OUT})}
 if(v===1){fing(x+4,y,x+12,y-4);fing(x+2,y-1,x+8,y-8);fing(x-1,y-1,x+2,y-9);fing(x-4,y,x-5,y-8);fing(x-5,y+2,x-12,y-1)}
 if(v===2){for(const dx of [-3,-.5,2,4.5])fing(x+dx,y+5,x+dx+1.2,y+6.2,1.8);fing(x-5,y+1,x-5,y-8)}}
function picks(fn,n=3){PR.view='pics';PR.extra=()=>{for(let i=0;i<n;i++){const x=28+i*52;g.fillStyle='rgba(255,255,255,.75)';g.fillRect(x-22,20,44,64);g.strokeStyle='#c9a24a';g.lineWidth=1;g.strokeRect(x-22,20,44,64);
  g.fillStyle='#2b2135';g.font='bold 7px sans-serif';g.textAlign='center';g.fillText('ABC'[i],x,30);g.textAlign='left';fn(i,x)}}}
function miniFig(pose,x,y,s,o){g.save();g.translate(x,y);g.scale(s,s);g.translate(-76,-88);drawFigure(POSE[pose],o||{});g.restore()}

/* ---------- qibla compass ---------- */
function qiblaBearing(){const c=cityInfo(),r=Math.PI/180,f1=c.lat*r,f2=21.4225*r,dl=(39.8262-c.lon)*r;const b=Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))/r;return(b+360)%360}
function compassScene(st){return()=>{const cx=80,cy=50,R2=30;g.fillStyle='#f3e6cc';g.beginPath();g.arc(cx,cy,R2+5,0,7);g.fill();g.strokeStyle='#8a6a4a';g.lineWidth=2;g.stroke();
 g.font='bold 6px sans-serif';g.textAlign='center';g.fillStyle='#2b2135';const lab=[['N',0],['E',90],['S',180],['W',270]];
 for(const [l,a] of lab){const r=a*Math.PI/180;g.fillText(tr(l),cx+Math.sin(r)*(R2-6),cy-Math.cos(r)*(R2-6)+2)}
 for(let a=0;a<360;a+=30){const r=a*Math.PI/180;g.fillRect(cx+Math.sin(r)*(R2+1)-.5,cy-Math.cos(r)*(R2+1)-.5,1,1)}
 if(st.show){const r=st.q*Math.PI/180;g.fillStyle='#1a1a1a';g.fillRect(cx+Math.sin(r)*(R2+9)-3,cy-Math.cos(r)*(R2+9)-3,6,6);g.fillStyle='#e0b050';g.fillRect(cx+Math.sin(r)*(R2+9)-3,cy-Math.cos(r)*(R2+9)-1.5,6,1)}
 const r=st.a*Math.PI/180;g.strokeStyle='#a8433a';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(cx-Math.sin(r)*8,cy+Math.cos(r)*8);g.lineTo(cx+Math.sin(r)*(R2-10),cy-Math.cos(r)*(R2-10));g.stroke();
 g.fillStyle='#a8433a';g.beginPath();g.arc(cx+Math.sin(r)*(R2-10),cy-Math.cos(r)*(R2-10),3,0,7);g.fill();
 g.fillStyle='#2b2135';g.font='5px sans-serif';g.fillText(tr(fmt('Mat pointing: {a}°',{a:Math.round(st.a)})),cx,cy+R2+13);g.textAlign='left'}}
/* ---------- sky for prayer times ---------- */
function skyTime(kind){return()=>{const top={dawn:'#2a3a6e',sunset:'#3a2a5e',noon:'#4f97d0'}[kind],bot={dawn:'#f0b27a',sunset:'#e0603a',noon:'#bfe3ff'}[kind];
 const gr=g.createLinearGradient(0,0,0,80);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,160,92);
 if(kind==='noon'){g.fillStyle='#ffe27a';g.beginPath();g.arc(86,22,7,0,7);g.fill()}
 if(kind==='sunset'){g.fillStyle='#ff9a4a';g.beginPath();g.arc(80,80,9,Math.PI,0);g.fill()}
 if(kind==='dawn'){g.fillStyle='rgba(255,255,255,.7)';for(const [x,y] of [[20,12],[60,8],[120,16],[140,6]])g.fillRect(x,y,1,1)}
 g.fillStyle='#2b3a2b';g.beginPath();g.moveTo(0,92);for(let x=0;x<=160;x+=8)g.lineTo(x,80+Math.sin(x/17)*3);g.lineTo(160,92);g.fill();
 g.fillStyle='#1f2a20';g.fillRect(100,62,4,22);g.fillRect(98,60,8,3);g.beginPath();g.arc(102,59,3,Math.PI,0);g.fill();g.fillRect(70,70,18,14);g.beginPath();g.arc(79,70,9,Math.PI,0);g.fill()}}

/* ---------- text ---------- */
const BIL=`Uncle Bilal`,IMM=`Imam Yusuf`;
const FATIHA=[
 [`بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`,`Bismillāhi r-raḥmāni r-raḥīm`,`In the name of Allah, the Most Merciful, the Most Kind.`],
 [`الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ`,`Al-ḥamdu lillāhi rabbi l-ʿālamīn`,`All praise belongs to Allah, Lord of all the worlds,`],
 [`الرَّحْمَٰنِ الرَّحِيمِ`,`Ar-raḥmāni r-raḥīm`,`the Most Merciful, the Most Kind,`],
 [`مَالِكِ يَوْمِ الدِّينِ`,`Māliki yawmi d-dīn`,`Master of the Day of Judgement.`],
 [`إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ`,`Iyyāka naʿbudu wa iyyāka nastaʿīn`,`You alone we worship, and You alone we ask for help.`],
 [`اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ`,`Ihdinā ṣ-ṣirāṭa l-mustaqīm`,`Guide us to the straight path,`],
 [`صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ`,`Ṣirāṭa lladhīna anʿamta ʿalayhim ghayri l-maghḍūbi ʿalayhim wa lā ḍ-ḍāllīn`,`the path of those You have blessed — not of those who earned Your anger, nor of those who went astray.`]];
const TASH=[
 [`التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ`,`At-taḥiyyātu lillāhi wa ṣ-ṣalawātu wa ṭ-ṭayyibāt`],
 [`السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ`,`As-salāmu ʿalayka ayyuha n-nabiyyu wa raḥmatu llāhi wa barakātuh`],
 [`السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ`,`As-salāmu ʿalaynā wa ʿalā ʿibādi llāhi ṣ-ṣāliḥīn`],
 [`أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ`,`Ashhadu an lā ilāha illa llāh`],
 [`وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ`,`Wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh`]];
const recite=v=>RAW(LANG==='ar'?v[0]:v[0]+'\n'+v[1]);const mean=v=>LANG==='ar'?'':'\n'+tr(v[2]);
/* order challenge: pick the next line among three */
async function orderChallenge(lines,q,name,after){for(let i=1;i<lines.length;i++){const wrong=lines.filter((_,j)=>j!==i&&j!==i-1);const opts=[lines[i],...shuffle(wrong).slice(0,2)];const sh=shuffle(opts.slice());
  await quiz(q,sh.map(recite),sh.indexOf(lines[i]),null,`Not that one yet — listen to the rhythm and try again.`,name);if(after)await after(i)}}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
