/* src/story/tawhid/sprites.js
   Sprites for the darih, graves, campfire, animals.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- sprites ---------- */
SP.qubba=mkSp(132,150,x=>{x.fillStyle='rgba(40,30,20,.22)';x.beginPath();x.ellipse(66,144,62,6,0,0,7);x.fill();
 x.fillStyle='#e9e3d6';x.fillRect(14,62,104,82);x.fillStyle='#fbf8f1';x.fillRect(14,62,104,6);x.fillStyle='#d8cfbd';x.fillRect(104,68,14,76);
 x.fillStyle='#2f7a4a';x.fillRect(10,56,112,8);x.fillStyle='#3f9a5e';for(let i=12;i<120;i+=8)x.fillRect(i,57,4,3);
 x.fillStyle='#2f7a4a';x.beginPath();x.ellipse(66,58,40,42,0,Math.PI,0);x.fill();x.fillStyle='#4aa86a';x.beginPath();x.ellipse(56,44,14,20,-.3,Math.PI,0);x.fill();
 x.strokeStyle='rgba(20,60,35,.5)';for(let i=-30;i<=30;i+=10){x.beginPath();x.moveTo(66+i*.2,18);x.quadraticCurveTo(66+i,40,66+i*1.3,58);x.stroke()}
 x.fillStyle='#d4af37';x.fillRect(64,6,4,12);x.beginPath();x.arc(66,6,4,0,7);x.fill();
 x.fillStyle='#2f7a4a';x.beginPath();x.moveTo(52,144);x.lineTo(52,110);x.quadraticCurveTo(66,92,80,110);x.lineTo(80,144);x.fill();x.fillStyle='#24603a';x.fillRect(65,104,2,40);
 x.fillStyle='#2f7a4a';for(const wx of [28,94]){x.beginPath();x.moveTo(wx,100);x.lineTo(wx,86);x.quadraticCurveTo(wx+5,80,wx+10,86);x.lineTo(wx+10,100);x.fill()}});
SP.grave=mkSp(36,24,x=>{x.fillStyle='rgba(60,40,20,.25)';x.fillRect(3,18,32,5);x.fillStyle='#ece6d8';x.fillRect(2,8,30,12);x.fillStyle='#fffaf0';x.fillRect(2,8,30,3);
 x.fillStyle='#d8d0bf';x.fillRect(2,18,30,2);x.fillStyle='#ece6d8';x.fillRect(26,0,7,18);x.fillStyle='#fffaf0';x.fillRect(26,0,7,2);x.fillStyle='#2f7a4a';x.fillRect(6,12,18,2)});
SP.campfire=mkSp(28,20,x=>{x.fillStyle='#4a3020';x.fillRect(2,14,24,4);x.fillRect(6,12,16,3);x.fillStyle='#7a7470';for(const [a,b] of [[1,15],[25,15],[4,17],[22,17]])x.fillRect(a,b,3,3)});
ARTP.then(()=>{if(SP.house2)SP.hutD=mkSp(SP.house2.width,SP.house2.height,x=>{x.drawImage(SP.house2,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(45,25,55,.55)';x.fillRect(0,0,SP.house2.width,SP.house2.height)});
 const base=SP.cf12,back=SP.cb12;if(base){for(const [k,c] of [['cfsorc',base],['cbsorc',back]])if(c)SP[k]=mkSp(c.width,c.height,x=>{x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(70,30,80,.45)';x.fillRect(0,0,c.width,c.height)})}
 for(const id of ['shrine','forest'])if(MAPS[id]){MAPS[id].pre=null;MAPS[id].objs=null}});
function drawRooster(x,y){const b=Math.sin(clock/180)*.5;g.fillStyle='rgba(30,20,10,.25)';g.beginPath();g.ellipse(x+8,y+14.5,4,1.4,0,0,7);g.fill();
 g.fillStyle='#2b5a3a';g.beginPath();g.moveTo(x+4,y+9+b);g.lineTo(x+1,y+5+b);g.lineTo(x+5,y+7+b);g.fill();
 g.fillStyle='#c8642a';g.beginPath();g.ellipse(x+8,y+10+b,4.2,3.2,0,0,7);g.fill();g.fillStyle='#e8a040';g.beginPath();g.ellipse(x+10.5,y+6.5+b,2,2.2,0,0,7);g.fill();
 g.fillStyle='#d42a2a';g.fillRect(x+10,y+3.6+b,2,1.6);g.fillStyle='#f0c020';g.fillRect(x+12.3,y+6.3+b,1.5,.8);g.fillStyle='#222';g.fillRect(x+11,y+6+b,.6,.6);
 g.fillStyle='#e8b040';g.fillRect(x+7,y+13+b,.6,2);g.fillRect(x+9,y+13+b,.6,2)}
function drawSheep(x,y){g.fillStyle='rgba(30,20,10,.25)';g.beginPath();g.ellipse(x+8,y+14.5,6,1.6,0,0,7);g.fill();g.fillStyle='#2a2420';g.fillRect(x+4,y+11,1.2,3.5);g.fillRect(x+11,y+11,1.2,3.5);
 g.fillStyle='#f4f0e6';for(const [a,b,r] of [[6,8,3.4],[9,7.5,3.6],[11,9,3],[7,10.5,3],[10,11,2.8]]){g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}
 g.fillStyle='#2a2420';g.beginPath();g.ellipse(x+3,y+8,2,2.4,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x+2,y+7.5,.6,.6)}
function drawJar(x,y){g.fillStyle='rgba(30,20,10,.25)';g.beginPath();g.ellipse(x+8,y+14.5,5,1.5,0,0,7);g.fill();g.fillStyle='#a8582e';g.beginPath();g.ellipse(x+8,y+9.5,5,5.2,0,0,7);g.fill();
 g.fillStyle='#c8743e';g.beginPath();g.ellipse(x+6.5,y+8,2,3,0,0,7);g.fill();g.fillStyle='#7a3a1c';g.fillRect(x+5,y+3,6,2);g.fillStyle='#2a1a10';g.fillRect(x+6.5,y+3.4,3,.8);
 if(Math.floor(clock/400)%3===0){g.fillStyle='#ffe27a';g.fillRect(x+12,y+4,1,1)}}
function drawFire(x,y){g.drawImage(SP.campfire,x+1,y+6,14,10);for(let i=0;i<5;i++){const f=Math.sin(clock/90+i*1.7);g.fillStyle=['#ffd84a','#ff9a2a','#e8502a'][i%3];g.beginPath();g.ellipse(x+5+i*1.6,y+10-2-Math.abs(f)*2,1.4,2.6+Math.abs(f)*1.5,0,0,7);g.fill()}
 g.fillStyle='rgba(255,180,80,.10)';g.beginPath();g.arc(x+8,y+10,22,0,7);g.fill()}
