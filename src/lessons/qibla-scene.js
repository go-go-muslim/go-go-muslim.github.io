/* src/lessons/qibla-scene.js
   Facing the qibla (chapter 2, with Uncle Bilal). Inspired by the author's sketch: Hamza, in
   his everyday clothes, lifts his prayer mat; a compass appears on it, with East and a golden
   Kaaba at the true qibla angle of the player's city. The player turns the needle; as it gets
   close to the qibla, the mihrab slides into view on the mosque wall behind. Then Uncle Bilal
   asks Hamza to put on the white qamis and the kufi.
   Uses the front-view Hamza of wudu-scene.js (wHamza).
   (All files share one scope and load in the order of src/manifest.json.) */
const QB={a:0,disp:0,q:90,ok:0,help:0};
const qWrap=d=>((d%360)+540)%360-180;
const Q_CX=141,Q_K=.75;                       /* where "straight ahead" is on the wall, and pixels per degree */

function qPanorama(t){const a=QB.disp;
 g.fillStyle='#efe4cc';g.fillRect(0,0,160,97);
 /* zellige frieze, sliding as Hamza turns */
 g.fillStyle='#e6efe8';g.fillRect(0,25,160,8);const off=((-a*Q_K)%8+8)%8;
 for(let x=-8+off;x<168;x+=8){g.fillStyle='#2f7f6a';g.beginPath();g.moveTo(x+4,25.5);g.lineTo(x+7.5,29);g.lineTo(x+4,32.5);g.lineTo(x+.5,29);g.fill();g.fillStyle='#e3b34a';g.fillRect(x+3.3,28.3,1.4,1.4)}
 g.fillStyle='#b98a4e';g.fillRect(0,24.5,160,1);g.fillRect(0,32.8,160,1);
 /* pillars and arches every 30° */
 for(let b=0;b<360;b+=30){const x=Q_CX+qWrap(b-a)*Q_K;if(x<-50||x>210)continue;
  g.strokeStyle='#d6c19a';g.lineWidth=2;g.beginPath();g.moveTo(x,46);g.quadraticCurveTo(x+21,30,x+42,46);g.stroke();
  g.fillStyle='#dccaa4';g.fillRect(x-2.5,44,5,53);g.fillStyle='#c9b38a';g.fillRect(x-3.5,43,7,2.4);g.fillRect(x-3.5,94,7,3)}
 /* the mihrab, appearing little by little as the mat gets close to the qibla */
 const d=qWrap(QB.q-a),x=Q_CX+d*Q_K,al=Math.max(0,1-Math.abs(d)/55);
 if(al>0&&x>-30&&x<190){g.save();g.globalAlpha=.15+.85*al;
  if(QB.ok){const p=.5+.5*Math.sin(t/180);g.fillStyle=`rgba(255,226,120,${.25+.2*p})`;g.beginPath();g.arc(x,58,22+3*p,0,7);g.fill()}
  g.fillStyle='#c9a24a';g.beginPath();g.moveTo(x-13,97);g.lineTo(x-13,52);g.quadraticCurveTo(x,28,x+13,52);g.lineTo(x+13,97);g.fill();
  g.fillStyle='#2f6e5a';g.beginPath();g.moveTo(x-10,97);g.lineTo(x-10,54);g.quadraticCurveTo(x,34,x+10,54);g.lineTo(x+10,97);g.fill();
  g.fillStyle='#e8c25a';g.fillRect(x-.5,40,1,6);g.beginPath();g.arc(x,48,2.2,0,7);g.fill();
  if(al>.55){g.font='bold 5px sans-serif';g.textAlign='center';g.fillText('القبلة',x,66);g.textAlign='left'}
  g.restore()}
 /* carpet floor */
 g.fillStyle='#a8433a';g.fillRect(0,97,160,47);g.fillStyle='#8f3530';for(let y=104;y<144;y+=9)g.fillRect(0,y,160,1.2);
 g.fillStyle='#d9a441';for(let y=100;y<144;y+=9)for(let x2=4;x2<160;x2+=10)g.fillRect(x2,y,1.2,1.2)}

/* the mat with its compass (Hamza holds it up, tilted, above his head) */
function qRug(t){const R=15,a=QB.disp,q=QB.q;g.save();g.translate(92,40);g.rotate(.18);
 g.fillStyle='rgba(30,20,20,.22)';g.fillRect(-30,-31,66,70);
 g.fillStyle='#3d2b25';g.fillRect(-33.6,-35.6,67.2,71.2);g.fillStyle='#7a2f2f';g.fillRect(-33,-35,66,70);
 g.fillStyle='#a8433a';g.fillRect(-29,-31,58,62);
 g.fillStyle='#e0b050';for(let i=-30;i<30;i+=5){g.fillRect(i,-33.5,2,1);g.fillRect(i,32.5,2,1)}for(let i=-32;i<32;i+=5){g.fillRect(-31.6,i,1,2);g.fillRect(30.6,i,1,2)}
 /* the onion arch of the mat (its pointed top shows the mat's front) */
 g.fillStyle='#c25a48';g.beginPath();g.moveTo(-22,29);g.lineTo(-22,-6);g.bezierCurveTo(-22,-20,-6,-20,0,-29);g.bezierCurveTo(6,-20,22,-20,22,-6);g.lineTo(22,29);g.closePath();g.fill();
 g.strokeStyle='#e0b050';g.lineWidth=.8;g.stroke();
 /* the compass */
 const cy=4;g.fillStyle='#3d2b25';g.beginPath();g.arc(0,cy,R+1.6,0,7);g.fill();g.fillStyle='#f6ecd4';g.beginPath();g.arc(0,cy,R+.8,0,7);g.fill();
 g.strokeStyle='#8a6a4a';g.lineWidth=.5;for(let k=0;k<360;k+=15){const r=k*Math.PI/180,l=k%90?1.4:2.6;g.beginPath();g.moveTo(Math.sin(r)*(R-l),cy-Math.cos(r)*(R-l));g.lineTo(Math.sin(r)*R,cy-Math.cos(r)*R);g.stroke()}
 g.textAlign='center';g.font='bold 4.6px sans-serif';
 for(const [l,k] of [['N',0],['E',90],['S',180],['W',270]]){const r=k*Math.PI/180;g.fillStyle=k===90?'#b0284a':'#2b2135';g.fillText(tr(l),Math.sin(r)*(R-5),cy-Math.cos(r)*(R-5)+1.7)}
 g.font='bold 3.4px sans-serif';g.fillStyle='#b0284a';g.fillText(LANG==='ar'?'الشرق':tr('East'),R+4,cy-9.5);
 /* the Kaaba, at the true qibla angle */
 {const r=q*Math.PI/180,kx=Math.sin(r)*(R+5.2),ky=cy-Math.cos(r)*(R+5.2);
  if(QB.ok){g.fillStyle=`rgba(255,226,120,${.5+.4*Math.sin(t/150)})`;g.beginPath();g.arc(kx,ky,4.4,0,7);g.fill()}
  g.fillStyle='#1a1a1a';g.fillRect(kx-2.6,ky-2.6,5.2,5.2);g.fillStyle='#e0b050';g.fillRect(kx-2.6,ky-1.4,5.2,.9)}
 /* the needle = where the mat is facing */
 {const r=a*Math.PI/180,s=Math.sin(r),c=-Math.cos(r),px=-c,py=s;
  g.fillStyle=QB.ok?'#e8b923':'#c0303a';g.beginPath();g.moveTo(s*(R-2.5),cy+c*(R-2.5));g.lineTo(px*2.2,cy+py*2.2);g.lineTo(-px*2.2,cy-py*2.2);g.fill();
  g.fillStyle='#2b3550';g.beginPath();g.moveTo(-s*(R-6),cy-c*(R-6));g.lineTo(px*2.2,cy+py*2.2);g.lineTo(-px*2.2,cy-py*2.2);g.fill();
  g.fillStyle='#e0b050';g.beginPath();g.arc(0,cy,1.4,0,7);g.fill()}
 g.fillStyle='#fbe9c0';g.font='3.6px sans-serif';g.direction=LANG==='ar'?'rtl':'ltr';g.fillText(fmt('Mat {a}° · Qibla {q}°',{a:Math.round(((QB.a%360)+360)%360),q:Math.round(q)}),0,26);g.direction='ltr';
 g.textAlign='left';g.restore()}

function qiblaScene(){return t=>{QB.disp+=qWrap(QB.a-QB.disp)*.2;
 qPanorama(t);qRug(t);
 /* Hamza (everyday clothes), arms up, holding the mat — slight breathing bob */
 const bob=Math.sin(t/420)*.6;
 const v={...W0,rEx:65,rEy:27+bob,rWx:73.3,rWy:14.6+bob,lEx:97,lEy:29+bob,lWx:95.6,lWy:18.6+bob};
 g.save();g.translate(58,141);g.scale(.9,.9);g.translate(-80,-96);wHamza(v);g.restore();
 if(QB.ok)for(let i=0;i<3;i++){const k=(t/900+i/3)%1;g.fillStyle=`rgba(255,226,120,${1-k})`;g.fillRect(60+Math.sin(i*2.1+t/300)*14,70-k*20,1.4,1.4)}
 if(QB.help){g.fillStyle='rgba(43,33,53,.85)';g.fillRect(84,118,74,22);g.fillStyle='#fff';g.font='5px sans-serif';g.textAlign='center';g.direction=LANG==='ar'?'rtl':'ltr';
  g.fillText(tr('◀ ▶ turn the mat'),121,127);g.fillText(tr('A: pray this way'),121,135);g.direction='ltr';g.textAlign='left'}}}

async function qiblaLesson(){Object.assign(QB,{a:0,disp:0,q:qiblaBearing(),ok:0,help:0});
 Object.assign(W,{face:'smile',behind:0,wet:{},fx:[],bub:null});
 PR.title=`5 · Facing the qibla`;PR.sub='';PR.view='qibla';PR.extra=qiblaScene();PR.hl=[];
 await say(`We face the Kaaba in Makkah. From where you live (your city in Settings), Makkah lies towards the east — a little to the south. Turn the prayer mat to face it!`,BIL);
 await say(`Look at the compass on your mat: "E" is the east, and the little golden Kaaba shows the qibla. Turn the mat until the needle points at the Kaaba — and watch the wall in front of you!`,BIL);
 if(window.__TEST){QB.a=QB.disp=QB.q;QB.ok=1}
 else{hideDlg();QB.help=1;let tries=0;
  for(;;){const k=await waitKey();
   if(k==='left'||k==='up')QB.a-=6;else if(k==='right'||k==='down')QB.a+=6;
   const d=Math.abs(qWrap(QB.a-QB.q));
   if(d<=3){QB.ok=1;sfx('ok');break}
   if(k==='a'||k==='start'){if(d<=15){QB.ok=1;sfx('ok');break}
    sfx('no');G.mistakes++;QB.help=0;tries++;
    await say(tries>1?fmt(`Hint: the qibla is at about {q}°. East is 90°.`,{q:Math.round(QB.q)}):`Not quite — Makkah is towards the east, slightly south. Keep turning!`,BIL);hideDlg();QB.help=1}
   else sfx('blip')}
  QB.help=0;await sleep(900)}
 await say(fmt(`Well done! The qibla from here is about {q}°. A small difference doesn't matter — what counts is facing the direction of the Kaaba (2:144).`,{q:Math.round(QB.q)}),BIL);
 /* dressed for the prayer */
 await say(`Before you stand on the mat, one more thing. Allah says: "O children of Adam, take your adornment at every place of prayer." (7:31) Here — put on this clean white qamis and the kufi.`,BIL);
 await say(`It isn't an obligation, but it is a more beautiful and complete way to stand before Allah. The Prophet ﷺ said: "Wear white clothes, for they are among the best of your clothes." (Abu Dawud 3878)`,BIL);
 await fadeOut();PR.dress='qamis';G.f.qamis=1;PR.view='fig';PR.pose='stand';PR.from=null;PR.opt={};PR.title=`Dressed for the prayer`;await fadeIn();sfx('lvl');
 await toast(`Hamza puts on the white qamis and the kufi.`,2200)}
