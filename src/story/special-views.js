/* src/story/special-views.js
   Telescope and special close-up views used by the story.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- SPECIAL VIEWS ---------- */
function applyDyn(){}
const SKYSTARS=Array.from({length:80},(_,i)=>{const f=v=>{const r=Math.sin(v)*43758.5453;return r-Math.floor(r)};return[f(i*12.99+1)*160,f(i*78.23+7)*100,i%9===0?2:1,i]});
function mix(a,b,k){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(((A>>s)&255)*(1-k)+((B>>s)&255)*k).toString(16).padStart(2,'0')).join('')}
const crescentC=(()=>{const c=mkc(20,20),x=c.getContext('2d');x.fillStyle='#fff6cf';x.beginPath();x.arc(10,10,7,0,7);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(13,8,7,0,7);x.fill();return c})();
function skyScene(mode){return t=>{
 const k=Math.min(1,t/(mode==='sunrise'?4200:4600));let top='#040a22',bot='#16285e';
 if(mode==='sunrise'){top=mix('#040a22','#4f8fe0',k);bot=mix('#16285e','#ffb070',k)}if(mode==='hilal'){top='#141a46';bot='#e48a58'}
 const gr=g.createLinearGradient(0,0,0,110);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,160,144);
 if(mode!=='sunrise'&&mode!=='hilal'){g.fillStyle='rgba(180,190,255,.06)';for(let i=0;i<8;i++){g.beginPath();g.ellipse(20+i*18,70-i*7,14,6,-.4,0,7);g.fill()}}
 const sa=mode==='sunrise'?1-k:mode==='hilal'?.55:1,drift=mode==='free'?(t/120)%160:0;
 for(const [x,y,s,i] of SKYSTARS){if(mode==='hilal'&&i%3)continue;const tw=((t/260+i*1.7)%6)<1;g.globalAlpha=sa*(tw?1:.6);g.fillStyle=i%5?'#ffffff':'#ffe9a0';const xx=(x+drift)%160;g.fillRect(xx,y,s,s);if(tw&&s>1)g.fillRect(xx-1,y,s+2,1)}g.globalAlpha=1;
 if(mode==='free'){const sp=(t%3600)/3600;if(sp<.25){const q=sp/.25;g.fillStyle='#fff';for(let j=0;j<7;j++){g.globalAlpha=(1-j/7)*(1-q);g.fillRect(30+q*90-j*3,20+q*30-j,2,1)}g.globalAlpha=1}}
 const star=(x,y,col)=>{const p=1+Math.sin(t/180);const rg=g.createRadialGradient(x,y,0,x,y,12+p*2);rg.addColorStop(0,col);rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,12+p*2,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x-1,y-1,3,3);g.fillRect(x-5-p,y,11+p*2,1);g.fillRect(x,y-5-p,1,11+p*2)};
 if(mode==='star')star(100,36,'rgba(255,250,220,.9)');
 if(mode==='starset'){const y=36+k*66;star(100,y,y>62?'rgba(255,150,90,.85)':'rgba(255,250,220,.9)')}
 const moon=(x,y)=>{const rg=g.createRadialGradient(x,y,6,x,y,22);rg.addColorStop(0,'rgba(255,250,220,.5)');rg.addColorStop(1,'rgba(255,250,220,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,22,0,7);g.fill();g.fillStyle='#f6f1d8';g.beginPath();g.arc(x,y,10,0,7);g.fill();g.fillStyle='#d9d2b0';for(const [a,b,r] of [[-3,-2,2.5],[4,3,2],[2,-5,1.4],[-4,5,1.2]]){g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}};
 if(mode==='moon')moon(70,106-k*64);if(mode==='moonset')moon(70,42+k*66);
 if(mode==='sunrise'){const y=114-k*48;const rg=g.createRadialGradient(80,y,8,80,y,46);rg.addColorStop(0,'rgba(255,220,120,.85)');rg.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=rg;g.beginPath();g.arc(80,y,46,0,7);g.fill();g.fillStyle='#ffe27a';g.beginPath();g.arc(80,y,12,0,7);g.fill()}
 if(mode==='hilal'){const rg=g.createRadialGradient(96,52,2,96,52,16);rg.addColorStop(0,'rgba(255,246,207,.35)');rg.addColorStop(1,'rgba(255,246,207,0)');g.fillStyle=rg;g.beginPath();g.arc(96,52,16,0,7);g.fill();g.drawImage(crescentC,86,42)}
 g.fillStyle=mode==='sunrise'?mix('#0b1030','#3a2a4a',k):'#0a0f26';g.beginPath();g.moveTo(0,144);for(let x=0;x<=160;x+=4)g.lineTo(x,94+Math.sin(x/21)*5+Math.sin(x/7)*1.5);g.lineTo(160,144);g.fill();
 g.fillRect(124,76,4,20);g.fillRect(122,74,8,3);g.beginPath();g.arc(126,73,3,Math.PI,0);g.fill();g.fillRect(125,66,1,5);g.beginPath();g.arc(108,95,9,Math.PI,0);g.fill();
 g.fillStyle='#000';g.beginPath();g.rect(0,0,160,144);g.arc(80,58,56,0,Math.PI*2);g.fill('evenodd');
 g.strokeStyle='#c9a24a';g.lineWidth=3;g.beginPath();g.arc(80,58,56,0,7);g.stroke();g.strokeStyle='#6a4a18';g.lineWidth=1;g.beginPath();g.arc(80,58,53.5,0,7);g.stroke();
 g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.beginPath();g.arc(80,58,47,3.7,4.5);g.stroke()}}
async function intoScope(mode){await fadeOut();setCut(skyScene(mode));await fadeIn()}
async function outOfScope(){await fadeOut();setCut(null);await fadeIn()}
async function skyPlay(mode,ms){hideDlg();setCut(skyScene(mode));await sleep(ms)}
