/* src/world/sea-capes.js
   Cape Malabata (east) and Cap Spartel (west) maps.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- outdoor maps get the full sky light ---------- */
for(const id of ['village','hill','fields','quarter','forest','shrine'])if(MAPS[id])MAPS[id].outdoor=true;
/* ---------- the two sea capes ---------- */
{const h=MAPS.hill;rect(h,8,9,6,1,':');warp(h,13,9,'eastcape',1,6,'right');
 const m=mk('eastcape',16,12,'.',{name:'Cape Malabata',enc:false});m.outdoor=true;border(m,'T');rect(m,11,0,5,12,'~');rect(m,10,1,1,10,'z');rect(m,0,6,10,1,':');rect(m,8,4,2,3,':');
 for(const [x,y] of [[10,2],[10,9],[12,4],[13,8]])set(m,x,y,'X');set(m,0,6,':');warp(m,0,6,'hill',12,9,'left');
 m.signs={'6,5':'CAPE MALABATA — the sea to the EAST. At the end of the night, watch here for the false dawn, the true dawn and the sunrise.'};m.extra=[{sp:'sign',x:6*16+8,y:5*16+15,w:13.5,h:16.5}];
 const f=MAPS.forest;rect(f,0,8,3,1,':');warp(f,0,8,'westcape',14,7,'left');
 const w=mk('westcape',16,12,'.',{name:'Cap Spartel',enc:false});w.outdoor=true;border(w,'T');rect(w,0,0,5,12,'~');rect(w,5,1,1,10,'z');rect(w,6,7,10,1,':');rect(w,6,5,2,3,':');
 for(const [x,y] of [[5,3],[5,10],[3,5],[2,9]])set(w,x,y,'X');rect(w,9,1,3,3,'H');set(w,15,7,':');warp(w,15,7,'forest',1,8,'right');
 w.signs={'9,6':'CAP SPARTEL — the Atlantic Ocean to the WEST. Watch the sunset here (Maghrib), then the red twilight disappear (Isha).'};w.extra=[{sp:'sign',x:9*16+8,y:6*16+15,w:13.5,h:16.5},{sp:'lighthouse',x:10*16+8,y:3*16+15,w:30,h:58}];
 REGIONS.push(['Cedar Forest',['forest'],['forest',21,8,'left']],['Shrine of Sidi Lahcen',['shrine'],['shrine',2,6,'right']],['Cape Malabata (east)',['eastcape'],['eastcape',2,6,'right']],['Cap Spartel (west)',['westcape'],['westcape',13,7,'left']]);
 MAPS.eastcape.outdoor=true;MAPS.westcape.outdoor=true}
SP.lighthouse=mkSp(60,116,x=>{x.fillStyle='rgba(40,30,20,.25)';x.beginPath();x.ellipse(30,112,26,4,0,0,7);x.fill();
 const tw=x.createLinearGradient(12,0,48,0);tw.addColorStop(0,'#f2e6cc');tw.addColorStop(.6,'#e3d2b0');tw.addColorStop(1,'#c9b48c');x.fillStyle=tw;x.fillRect(14,34,32,78);
 x.fillStyle='#d9c69e';x.fillRect(8,100,44,12);x.fillStyle='#b8a078';for(let i=10;i<50;i+=6)x.fillRect(i,96,4,4);
 x.fillStyle='#e9dcc0';x.fillRect(11,30,38,6);for(let i=11;i<49;i+=6)x.fillRect(i,26,4,4);
 x.fillStyle='#2f5a7a';x.fillRect(19,14,22,14);x.fillStyle='#ffe9a0';x.fillRect(22,16,16,10);x.fillStyle='#2f5a7a';x.fillRect(29,16,2,10);
 x.fillStyle='#7a2a22';x.beginPath();x.moveTo(17,15);x.lineTo(30,3);x.lineTo(43,15);x.fill();
 x.fillStyle='#7a5a3a';for(const [a,b] of [[24,50],[24,72],[24,90]]){x.beginPath();x.moveTo(a,b+8);x.lineTo(a,b+2);x.quadraticCurveTo(a+6,b-4,a+12,b+2);x.lineTo(a+12,b+8);x.fill()}});
ARTP.then(()=>{for(const id of ['eastcape','westcape','hill','forest'])if(MAPS[id]){MAPS[id].pre=null;MAPS[id].objs=null}});
/* lighthouse beam at night, the sea glitter */
N('beam',{draw:(x,y)=>{const a=skyLight();if(a==null||a>-3)return;const k=Math.min(1,(-a-3)/8),an=clock/1400;g.save();g.globalAlpha=.35*k;const gr=g.createRadialGradient(x+8,y-26,0,x+8,y-26,70);gr.addColorStop(0,'rgba(255,240,170,.9)');gr.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=gr;
 g.beginPath();g.moveTo(x+8,y-26);g.arc(x+8,y-26,70,an,an+.35);g.closePath();g.fill();g.beginPath();g.moveTo(x+8,y-26);g.arc(x+8,y-26,70,an+Math.PI,an+Math.PI+.35);g.closePath();g.fill();g.restore()},at:()=>['westcape',10,2,'down']});
