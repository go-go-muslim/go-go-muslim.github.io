/* src/features/clock/adhan-scene.js
   The adhan in the game: Bilal on the minaret.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   THE ADHAN IN THE GAME — Bilal on the minaret, at each game prayer time
   (we hear the first two takbirs; the rest appears in comic bubbles, by itself)
   ===================================================================== */
const ADHAN_SEQ=[['اللهُ أَكْبَرُ، اللهُ أَكْبَرُ','Allahu akbar, Allahu akbar','Allah is the Greatest, Allah is the Greatest'],['اللهُ أَكْبَرُ، اللهُ أَكْبَرُ','Allahu akbar, Allahu akbar','Allah is the Greatest, Allah is the Greatest'],
 ['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ','Ash-hadu an la ilaha illa-Llah','I bear witness that none deserves worship but Allah'],['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ','Ash-hadu an la ilaha illa-Llah','I bear witness that none deserves worship but Allah'],
 ['أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ','Ash-hadu anna Muhammadan rasulu-Llah','I bear witness that Muhammad is the Messenger of Allah'],['أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ','Ash-hadu anna Muhammadan rasulu-Llah','I bear witness that Muhammad is the Messenger of Allah'],
 ['حَيَّ عَلَى الصَّلَاةِ','Hayya \'ala-s-salah','Come to prayer'],['حَيَّ عَلَى الصَّلَاةِ','Hayya \'ala-s-salah','Come to prayer'],
 ['حَيَّ عَلَى الْفَلَاحِ','Hayya \'ala-l-falah','Come to success'],['حَيَّ عَلَى الْفَلَاحِ','Hayya \'ala-l-falah','Come to success'],
 ['الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ','As-salatu khayrun mina-n-nawm','Prayer is better than sleep',1],['الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ','As-salatu khayrun mina-n-nawm','Prayer is better than sleep',1],
 ['اللهُ أَكْبَرُ، اللهُ أَكْبَرُ','Allahu akbar, Allahu akbar','Allah is the Greatest, Allah is the Greatest'],['لَا إِلٰهَ إِلَّا اللهُ','La ilaha illa-Llah','None deserves worship but Allah']];
let _arVoice;function arVoice(){if(_arVoice!==undefined)return _arVoice;try{const v=speechSynthesis.getVoices();_arVoice=v.find(x=>/^ar/i.test(x.lang))||null;if(!v.length)_arVoice=undefined}catch(e){_arVoice=null}return _arVoice||null}
try{speechSynthesis.onvoiceschanged=()=>{_arVoice=undefined;arVoice()}}catch(e){}
/* the two opening takbirs: the start of your own recording, or an Arabic voice, or a gentle melody */
async function playTakbirs(){audioInit();if(!S.sound)return 4200;
 if(adhanBlob&&AC){const buf=await decodeAdhan();if(buf){const sec=Math.min(buf.duration,S.tkSec||14),src=AC.createBufferSource(),gn=AC.createGain();src.buffer=buf;src.connect(gn);gn.connect(AC.destination);
  const t=AC.currentTime;gn.gain.setValueAtTime(1,t);gn.gain.setValueAtTime(1,t+sec-1.2);gn.gain.linearRampToValueAtTime(0,t+sec);try{src.start(t,0,sec)}catch(e){}return sec*1000}}
 const v=arVoice();if(v){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('اللهُ أكبرُ... اللهُ أكبر');u.voice=v;u.lang=v.lang;u.rate=.45;u.pitch=.85;speechSynthesis.speak(u);return 5200}catch(e){}}
 if(!AC)return 4200;const t0=AC.currentTime+.05,note=(f,s,d,f2)=>{const o=AC.createOscillator(),gn=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t0+s);if(f2)o.frequency.linearRampToValueAtTime(f2,t0+s+d*.8);
  lf.frequency.value=5.5;lg.gain.value=f*.012;lf.connect(lg);lg.connect(o.frequency);gn.gain.setValueAtTime(0,t0+s);gn.gain.linearRampToValueAtTime(.09,t0+s+.12);gn.gain.setValueAtTime(.09,t0+s+d-.25);gn.gain.linearRampToValueAtTime(0,t0+s+d);o.connect(gn);gn.connect(AC.destination);o.start(t0+s);lf.start(t0+s);o.stop(t0+s+d+.05);lf.stop(t0+s+d+.05)};
 /* Al-lah-u ak-bar, twice (rast-like contour) */
 for(const b of [0,3]){note(293.7,b,.45);note(293.7,b+.45,.35,329.6);note(329.6,b+.8,.9,349.2);note(329.6,b+1.7,.35);note(293.7,b+2.05,.75)}return 5400}
function adhanScene(st){return _t=>{const t=clock,gm=G.gm??720,a=sunAt(gm).alt,[top,bot]=skyCols(a,false);
 const gr=g.createLinearGradient(0,0,0,144);gr.addColorStop(0,rgb(top));gr.addColorStop(1,rgb(bot));g.fillStyle=gr;g.fillRect(0,0,160,144);
 const sv=Math.max(0,Math.min(1,(-a-7)/9));if(sv>0)for(const [x,y,r] of STARS){g.fillStyle=`rgba(255,255,255,${sv*(.6+.4*Math.sin(t/300+x))})`;g.fillRect(x,y*1.4,r,r)}
 if(a>-2){const k=Math.max(0,Math.min(1,(a+2)/10));g.fillStyle=`rgba(255,240,190,${.5*k})`;g.beginPath();g.arc(140,22,9,0,7);g.fill()}else{const m=moonAt(gm);if(m.alt>0)moonDisk(138,20,6,m.age)}
 const night=a<-6,lit=night?.55:0;
 /* the village roofs */
 const roof=(x,w,h,c)=>{g.fillStyle=c;g.fillRect(x,144-h,w,h);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x,144-h,w,2);if(night){g.fillStyle='rgba(255,214,120,.8)';g.fillRect(x+w/3,144-h+7,3,4)}};
 roof(0,30,30,night?'#4a4258':'#e8d6b8');roof(28,24,22,night?'#544a62':'#f2e2c4');roof(96,30,26,night?'#4a4258':'#ead2a8');roof(124,36,34,night?'#3f3a52':'#e2c9a0');
 /* the minaret: a square Moroccan tower, on the left */
 const mx=10,mw=40,top0=84;const mg=g.createLinearGradient(mx,0,mx+mw,0);mg.addColorStop(0,night?'#7a6a5a':'#ecd3a2');mg.addColorStop(1,night?'#5a4c40':'#c9a874');g.fillStyle=mg;g.fillRect(mx,top0,mw,144-top0);
 g.fillStyle=night?'#2f5a4a':'#2f7d5a';g.fillRect(mx,top0+5,mw,3);g.fillRect(mx,top0+40,mw,2);
 g.strokeStyle=night?'#4a3c30':'#a8844e';g.lineWidth=.8;for(const xx of [mx+5,mx+16,mx+27]){const yy=top0+12;g.beginPath();g.moveTo(xx,yy+20);g.lineTo(xx,yy+7);g.quadraticCurveTo(xx+4,yy,xx+8,yy+7);g.lineTo(xx+8,yy+20);g.stroke()}
 g.fillStyle=night?'#1a2a24':'#3a5a4a';g.fillRect(mx+16,top0+48,8,12);
 if(night){g.fillStyle='rgba(120,255,160,.3)';g.fillRect(mx-2,top0-2,mw+4,3)}
 /* lantern tower behind Bilal, with the jamur (three golden balls) */
 g.fillStyle=night?'#6a5a4a':'#e3c896';g.fillRect(mx+3,top0-30,13,28);g.fillStyle=night?'#2f5a4a':'#2f7d5a';g.beginPath();g.moveTo(mx+2,top0-30);g.lineTo(mx+9.5,top0-37);g.lineTo(mx+17,top0-30);g.fill();
 g.fillStyle=night?'#1a2a24':'#3a5a4a';g.fillRect(mx+7,top0-24,5,9);
 g.fillStyle='#d4af37';for(const [yy,r] of [[-40,2.4],[-45,1.9],[-49,1.3]]){g.beginPath();g.arc(mx+9.5,top0+yy,r,0,7);g.fill()}g.fillRect(mx+9.1,top0-53,.8,3.5);
 g.fillStyle=night?'#6a5a4a':'#dcc08c';g.fillRect(mx-3,top0-3,mw+6,4);for(let i=0;i<9;i++){g.beginPath();g.moveTo(mx-3+i*5.1,top0-3);g.lineTo(mx-3+i*5.1+2.55,top0-7.5);g.lineTo(mx-3+i*5.1+5.1,top0-3);g.fill()}
 /* Bilal on the terrace, hands at his ears, drawn large */
 const bx=mx+28,by=top0-3,talk=st.talking&&(Math.sin(t/90)>-.2);g.save();g.translate(bx,by);g.scale(1.75,1.75);
 g.fillStyle='#2e6a3e';g.beginPath();g.moveTo(-6,0);g.lineTo(-5,-14);g.quadraticCurveTo(0,-18,5,-14);g.lineTo(6,0);g.fill();g.fillStyle='rgba(0,0,0,.15)';g.fillRect(-.3,-14,.6,14);
 g.fillStyle='#d49a72';g.beginPath();g.arc(0,-20,4.2,0,7);g.fill();
 g.fillStyle='#f6f2ea';g.beginPath();g.ellipse(0,-23.2,4.2,2,0,Math.PI,0);g.fill();
 g.fillStyle='#8a8680';g.beginPath();g.moveTo(-4,-20);g.quadraticCurveTo(-3.4,-14.5,0,-13.6);g.quadraticCurveTo(3.4,-14.5,4,-20);g.quadraticCurveTo(0,-18,-4,-20);g.fill();
 g.fillStyle='#2a1a10';g.fillRect(-2,-21.2,1,.9);g.fillRect(1,-21.2,1,.9);
 g.fillStyle='#3a1a14';g.beginPath();g.ellipse(0,-17.4,1.2,talk?1.1:.3,0,0,7);g.fill();
 for(const sd of [-1,1]){g.fillStyle='#2e6a3e';g.beginPath();g.moveTo(sd*4,-13);g.lineTo(sd*7.5,-17);g.lineTo(sd*6,-19);g.lineTo(sd*3,-15);g.fill();g.fillStyle='#d49a72';g.beginPath();g.arc(sd*5,-20.2,1.6,0,7);g.fill()}
 g.restore();const mox=bx+3,moy=by-30;
 /* sound waves */
 if(st.talking){for(let i=0;i<3;i++){const p=((t/900)+i/3)%1;g.strokeStyle=`rgba(255,255,255,${.65*(1-p)})`;g.lineWidth=.9;g.beginPath();g.arc(mox+4,moy,6+p*14,-.8,.8);g.stroke()}}
 /* the comic speech bubble */
 const L=ADHAN_SEQ[st.i]||ADHAN_SEQ[0],ap=Math.min(1,(t-st.ti)/220),bx0=62,by0=8,bw=94,bh=LANG==='ar'?42:60;
 g.save();g.globalAlpha=ap;g.translate(bx0+bw/2,by0+bh/2);g.scale(.85+.15*ap,.85+.15*ap);g.translate(-(bx0+bw/2),-(by0+bh/2));
 g.fillStyle='#fffdf6';g.strokeStyle='#2b2135';g.lineWidth=1.2;
 g.beginPath();g.moveTo(bx0+4,by0+bh-18);g.lineTo(mox+8,moy-1);g.lineTo(bx0+6,by0+bh-8);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(bx0+8,by0);g.lineTo(bx0+bw-8,by0);g.quadraticCurveTo(bx0+bw,by0,bx0+bw,by0+8);g.lineTo(bx0+bw,by0+bh-8);g.quadraticCurveTo(bx0+bw,by0+bh,bx0+bw-8,by0+bh);g.lineTo(bx0+8,by0+bh);g.quadraticCurveTo(bx0,by0+bh,bx0,by0+bh-8);g.lineTo(bx0,by0+8);g.quadraticCurveTo(bx0,by0,bx0+8,by0);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fffdf6';g.fillRect(bx0-.6,by0+bh-17,2.4,8);
 g.textAlign='center';g.fillStyle='#1d3a2a';g.font="bold 9px 'Cairo','Amiri',serif";wrapText(L[0],bx0+bw/2,by0+15,bw-10,11,'rtl');
 if(LANG!=='ar'){g.fillStyle='#7a2a22';g.font='bold 4.8px sans-serif';wrapText(L[1],bx0+bw/2,by0+bh-22,bw-12,5.6);g.fillStyle='#4a4058';g.font='4.3px sans-serif';wrapText(tr(L[2]),bx0+bw/2,by0+bh-12,bw-12,5)}
 g.restore();g.textAlign='left';
 /* progress dots */
 const n=st.seq.length;for(let i=0;i<n;i++){g.fillStyle=i<=st.j?'#ffd84a':'rgba(255,255,255,.35)';g.beginPath();g.arc(80-n*2.5+i*5+2.5,140,1.2,0,7);g.fill()}
 g.fillStyle='rgba(20,15,10,.55)';g.fillRect(2,2,48,9);g.fillStyle='#ffe9a8';g.font='bold 4.6px sans-serif';g.fillText(pName(st.k)+' · '+HM(gm),4,8.2)}}
function wrapText(s,x,y,w,lh,dir){const words=String(s).split(' ');let line='',yy=y;const out=[];for(const wd of words){const tst=line?line+' '+wd:wd;if(g.measureText(tst).width>w&&line){out.push(line);line=wd}else line=tst}if(line)out.push(line);
 if(dir)g.direction=dir;for(const l of out){g.fillText(l,x,yy);yy+=lh}g.direction='inherit'}
async function gameAdhan(k){const seq=ADHAN_SEQ.map((l,i)=>i).filter(i=>!ADHAN_SEQ[i][3]||k==='fajr');const st={k,i:0,j:0,ti:clock,seq,talking:1};
 hideDlg();await fadeOut();setCut(adhanScene(st));await fadeIn();
 const tk=await playTakbirs();st.ti=clock;await sleep(Math.max(3200,tk));
 for(let j=1;j<seq.length;j++){st.j=j;st.i=seq[j];st.ti=clock;st.talking=1;await sleep(2300);st.talking=0;await sleep(350)}
 await sleep(500);await fadeOut();setCut(null);await fadeIn();
 await toast(RAW(fmt(tr('{p}: the adhan has been called — the mosque is open for prayer.'),{p:pName(k)})),2600)}
/* trigger: when the game clock reaches a prayer time */
{const _adv=advanceBy;advanceBy=function(min,natural){const b=G&&G.gm;_adv(min);if(!natural||b==null||!G||G.gm==null)return;const p=GPT();
 for(const k of ['fajr','dhuhr','asr','maghrib','isha']){const tt=p[k];const crossed=G.gm>=b?(b<tt&&G.gm>=tt):(b<tt||G.gm>=tt);if(crossed)GC.pend=k}}}
function canGameAdhan(){return S.gadhan!==false&&G&&G.ch>=1&&G.ch<5&&!onTitle&&!G.preview&&!busy&&!menuOpen&&!CUT&&!NOCLOCK.includes(G.map)&&!P.bed}
setInterval(()=>{if(GC.pend&&canGameAdhan()){const ad=$('#adh');if(ad&&!ad.hidden)return;const k=GC.pend;GC.pend=null;run(()=>gameAdhan(k))}},400);
