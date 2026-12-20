/* src/features/clock/telescope-sprites.js
   Three telescopes pointing N/E/W, and signposts.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- three telescopes, each one visibly pointing its own way ---------- */
function drawScope(dir){return(x,y)=>{const bx=x+8,by=y+14;g.fillStyle='rgba(40,30,20,.25)';g.beginPath();g.ellipse(bx,by,5,1.6,0,0,7);g.fill();
 g.strokeStyle='#4a4a56';g.lineWidth=1.1;for(const dx of [-4,0,4]){g.beginPath();g.moveTo(bx,by-7);g.lineTo(bx+dx,by);g.stroke()}
 const ang=dir==='north'?-Math.PI/2+.25:dir==='east'?-.45:Math.PI+.45;g.save();g.translate(bx,by-8);g.rotate(ang);
 g.fillStyle='#b8892e';g.fillRect(-3,-1.8,12,3.6);g.fillStyle='#f2d27a';g.fillRect(-3,-1.8,12,1);g.fillStyle='#8a6a2a';g.fillRect(8,-2.4,2.2,4.8);g.fillStyle='#2a3a5a';g.fillRect(9.6,-1.6,.8,3.2);g.restore();
 g.fillStyle='#5a5a66';g.beginPath();g.arc(bx,by-8,1.4,0,7);g.fill();
 g.fillStyle='#f2e6c8';g.fillRect(bx-3,by-4.6,6,3.6);g.fillStyle='#7a2a22';g.font='bold 3.4px sans-serif';g.textAlign='center';g.fillText(dir==='north'?'N':dir==='east'?'E':'W',bx,by-1.8);g.textAlign='left'}}
for(const [id,dir] of [['telescope','north'],['scopeE','east'],['scopeW','west']]){const d=NPCDEFS.find(n=>n.id===id);delete d.obj;d.draw=drawScope(dir)}
/* signposts to the other two telescopes */
{const h=MAPS.hill;set(h,12,8,'H');set(h,1,8,'H');h.signs=Object.assign(h.signs||{},{'12,8':'EAST → Cape Malabata: the dawn telescope (false dawn, true dawn, sunrise).','1,8':'WEST → the Cedar Forest, then Cap Spartel: the sunset telescope (Maghrib, Isha).'});
 h.extra=(h.extra||[]).concat([{sp:'sign',x:12*16+8,y:8*16+15,w:13.5,h:16.5},{sp:'sign',x:1*16+8,y:8*16+15,w:13.5,h:16.5}]);
 const f=MAPS.forest;set(f,2,7,'H');f.signs=Object.assign(f.signs||{},{'2,7':'WEST → Cap Spartel: the sunset telescope (Maghrib, Isha).'});f.extra=(f.extra||[]).concat([{sp:'sign',x:2*16+8,y:7*16+15,w:13.5,h:16.5}])}
