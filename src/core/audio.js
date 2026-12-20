/* src/core/audio.js
   Sound effects and tones (Web Audio).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- AUDIO ---------- */
let AC=null,adhanBuf=null;
function audioInit(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{})}
function tone(f,d,type='square',v=.05,t0=0,slide){if(!AC||!S.sound)return;const t=AC.currentTime+t0,o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+d+.03)}
const SFX={blip:()=>tone(900,.025,'square',.015),sel:()=>tone(700,.05,'square',.04),ok:()=>{tone(660,.08);tone(990,.14,'square',.05,.08)},no:()=>{tone(260,.1,'square',.05);tone(190,.18,'square',.05,.1)},
 card:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.16,'square',.045,i*.1)),hit:()=>tone(240,.14,'sawtooth',.06,0,70),heal:()=>[523,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.07,i*.12)),
 door:()=>tone(320,.09,'triangle',.08,0,520),bump:()=>tone(90,.07,'square',.04),enc:()=>{for(let i=0;i<8;i++)tone(i%2?470:350,.07,'square',.045,i*.07)},lvl:()=>[523,659,784,659,784,1047].forEach((f,i)=>tone(f,.12,'square',.05,i*.1)),
 crash:()=>{tone(900,.3,'sawtooth',.05,0,60);tone(500,.25,'square',.04,.05,80)},
 chime:()=>{tone(392,3,'sine',.07);tone(587,2.6,'sine',.05,.02);tone(784,2.2,'sine',.035,.04)}};
function sfx(n){try{SFX[n]&&SFX[n]()}catch(e){}}
