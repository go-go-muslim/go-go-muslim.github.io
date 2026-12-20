/* src/features/elders-hood.js
   Djellaba with the pointed hood for imams and elders.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- djellaba with the pointed hood (qob) for imams and elders ---------- */
const HOODED={cf40:'#ece4dc',cb40:'#ece4dc',cf41:'#cdb894',cb41:'#cdb894',cf42:'#a9b6c4',cb42:'#a9b6c4',cf44:'#b49c78',cb44:'#b49c78'};
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g2=n>>8&255,b=n&255;const c=v=>Math.max(0,Math.min(255,Math.round(f>0?v+(255-v)*f:v*(1+f))));return 'rgb('+c(r)+','+c(g2)+','+c(b)+')'}
function hoodify(){const UP=4;for(const k in HOODED){const c=SP[k];if(!c||c._hood)continue;const w=c.width,h=c.height,col=HOODED[k],back=k.startsWith('cb'),cx=w/2;
  const o=mkc(w,h+UP),x=o.getContext('2d');x.drawImage(c,0,UP);
  const hood=()=>{x.beginPath();x.moveTo(cx-9,UP+22);x.quadraticCurveTo(cx-8.6,UP+12,cx-7.4,UP+6);x.quadraticCurveTo(cx-5,UP-.6,cx+.6,0);x.quadraticCurveTo(cx+1.4,UP-1.6,cx+4.4,UP+.6);x.quadraticCurveTo(cx+8.4,UP+4,cx+8.8,UP+12);x.quadraticCurveTo(cx+9.2,UP+18,cx+9,UP+22);x.closePath()};
  x.save();hood();
  if(!back){x.moveTo(cx+6.4,UP+12.2);x.ellipse(cx,UP+12.2,6.4,9.4,0,0,Math.PI*2,true)}
  const gr=x.createLinearGradient(cx-9,0,cx+9,0);gr.addColorStop(0,shade(col,.16));gr.addColorStop(.55,col);gr.addColorStop(1,shade(col,-.2));x.fillStyle=gr;x.fill('evenodd');
  x.strokeStyle=shade(col,-.42);x.lineWidth=.7;hood();x.stroke();
  if(!back){x.strokeStyle=shade(col,-.3);x.lineWidth=.8;x.beginPath();x.ellipse(cx,UP+12.2,6.4,9.4,0,Math.PI*1.05,Math.PI*1.95);x.stroke()}
  else{x.strokeStyle=shade(col,-.28);x.lineWidth=.6;x.beginPath();x.moveTo(cx+.6,1);x.quadraticCurveTo(cx+1,UP+9,cx,UP+19);x.stroke();x.fillStyle=shade(col,-.1);x.beginPath();x.moveTo(cx-2.6,UP+19);x.lineTo(cx,UP+23.5);x.lineTo(cx+2.6,UP+19);x.fill()}
  x.restore();o._hood=1;SP[k]=o;
  const M=ARTM.legs[k];if(M&&!M._up){for(const f of ['hem','yb','crotch','hip'])if(M[f])M[f]+=UP;M._up=1}}}
