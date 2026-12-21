/* src/features/metal-signs.js
   Signs: a metal plate with an engraved inscription, on a metal pole, so that it is obvious they
   can be read (press A in front of them). Replaces the wooden signpost of the art sheet (SP.sign)
   everywhere: village, fields, Lookout Hill, forest and the two capes.
   (All files share one scope and load in the order of src/manifest.json.) */
function metalSign(){const c=document.createElement('canvas');c.width=28;c.height=34;const x=c.getContext('2d');
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.lineTo(a+w-r,b);x.quadraticCurveTo(a+w,b,a+w,b+r);x.lineTo(a+w,b+h-r);x.quadraticCurveTo(a+w,b+h,a+w-r,b+h);x.lineTo(a+r,b+h);x.quadraticCurveTo(a,b+h,a,b+h-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b);x.closePath()};
 /* pole and base */
 x.fillStyle='#262a33';x.fillRect(11.5,14,5,18.5);x.fillStyle='#69717f';x.fillRect(12.5,14,2.4,18.5);x.fillStyle='#a3abb8';x.fillRect(12.8,14,.9,18.5);
 x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(14,33,7,1.4,0,0,7);x.fill();
 x.fillStyle='#262a33';x.fillRect(8.5,30.5,11,3);x.fillStyle='#5a6270';x.fillRect(9.3,31,9.4,1.4);
 /* the plate: brushed steel */
 x.fillStyle='#1f232c';rr(.5,.5,27,16,3);x.fill();
 const gr=x.createLinearGradient(0,1.5,0,15.5);gr.addColorStop(0,'#eef3f8');gr.addColorStop(.45,'#aeb9c6');gr.addColorStop(.55,'#97a3b1');gr.addColorStop(1,'#cdd6df');
 x.fillStyle=gr;rr(1.6,1.6,24.8,13.8,2.2);x.fill();
 x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=.4;for(let y=3;y<15;y+=1.3){x.beginPath();x.moveTo(3,y);x.lineTo(25,y);x.stroke()}
 x.strokeStyle='rgba(40,50,65,.55)';x.lineWidth=.6;rr(3.2,3.2,21.6,10.6,1.4);x.stroke();
 /* rivets */
 for(const [a,b] of [[4.6,4.6],[23.4,4.6],[4.6,12.4],[23.4,12.4]]){x.fillStyle='#4a5260';x.beginPath();x.arc(a,b,1.05,0,7);x.fill();x.fillStyle='#f4f7fa';x.fillRect(a-.55,b-.55,.6,.6)}
 /* the engraved inscription: three lines of "writing" (dark groove with a light edge under it) */
 for(const [y,segs] of [[6.6,[[7,4],[11.6,3],[15.2,5.6]]],[9.1,[[7,6],[13.6,2.6],[16.8,4]]],[11.5,[[8.4,3.4],[12.4,5],[18,2.6]]]])
  for(const [a,w] of segs){x.fillStyle='#2e3644';x.fillRect(a,y,w,.95);x.fillStyle='rgba(255,255,255,.65)';x.fillRect(a,y+.95,w,.4)}
 /* a glint of light across the metal */
 x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(17,1.8);x.lineTo(20.5,1.8);x.lineTo(14.5,15.2);x.lineTo(11,15.2);x.closePath();x.fill();
 return c}
ARTP.then(()=>{SP.sign=metalSign();for(const id in MAPS)if(MAPS[id]&&!MAPS[id].paint)MAPS[id].pre=null});
