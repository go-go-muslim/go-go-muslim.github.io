/* src/features/clock/story-sync.js
   Story scenes that need night or sunset; the hill sky.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- story scenes that need the night (or the sunset) ---------- */
function nightNeed(){if(G.map!=='hill')return null;if(G.ch<=1&&!G.f.stars)return'stars';if(G.ch===3&&!G.f.hilal)return'hilal';return null}
async function waitForNight(){const k=nightNeed();if(!k)return true;initClock();const p=GPT(),gm=G.gm,a=sunAt(gm).alt;
 if(k==='stars'){if(a<-12)return true;
  await say(`The stars only shine at night, Hamza. Sit with me here — we'll pray Maghrib and Isha, and wait for the sky to fill.`,`Grandpa`);
  const i=await ask(`Wait with Grandpa until night?`,[`Yes, let's wait`,`Not now`]);if(i)return false;
  await setClock(p.isha+25,`The sun sets over the hills... Grandpa and Hamza pray Maghrib, then Isha. One by one, the stars appear.`);return true}
 if(gm>=p.set+2&&gm<p.set+45)return true;
 await say(`The new crescent can only be seen just after sunset, low in the western sky. Let's wait for Maghrib.`,`Grandpa`);
 const i=await ask(`Wait with Grandpa until sunset?`,[`Yes, let's wait`,`Not now`]);if(i)return false;
 await setClock(p.set+6,`The afternoon passes... The sun sinks behind the western hills.`);return true}
{const d=NPCDEFS.find(n=>n.id==='grandpa'),t0=d.talk;d.talk=async(n)=>{if(nightNeed()&&!(await waitForNight()))return;return t0(n)};
 const s=NPCDEFS.find(n=>n.id==='telescope'),s0=s.talk;s.talk=async(n)=>{const k=nightNeed();
  if(k){if(k==='stars'&&!G.f.gpTold)return s0(n);if(!(await waitForNight()))return;const had=G.f.stars;await s0(n);
   if(k==='stars'&&!had&&G.f.stars){G.f.ilmDay=G.day;await setClock(GPT().rise+15)}return}
  if(G.ch<=1&&!G.f.stars)return s0(n);return useScope('north')}}

/* the painted sky strip at the top of Lookout Hill follows the clock too */
fxBefore=(cx,cy)=>{const m=MAPS[G.map];if(!m||G.map!=='hill'||G.gm==null)return;const a=sunAt(G.gm).alt,k=Math.max(0,Math.min(1,(a+9)/9));if(k<=0)return;
 const [top,bot]=skyCols(a,G.gm>GPT().zawal);const gr=g.createLinearGradient(0,-cy,0,32-cy);gr.addColorStop(0,rgb(top));gr.addColorStop(1,rgb(bot));g.globalAlpha=k;g.fillStyle=gr;g.fillRect(0,-cy,160,32);g.globalAlpha=1;
 if(a>2){g.fillStyle='rgba(255,255,255,.75)';for(const [x,y,w] of [[20,8,14],[70,14,18],[120,6,12]]){const X=((x-cx*.3+clock/900)%200+200)%200-20;g.beginPath();g.ellipse(X,y-cy,w/2,3,0,0,7);g.fill()}}};
