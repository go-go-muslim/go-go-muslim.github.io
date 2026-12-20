/* src/graphics/ground-painters.js
   High-resolution ground painters (grass, sand, paths, water...).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- hi-res ground painters (native 32px tile) ---------- */
function rnd(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const PAL={g:'#9caa3c',gd:'#87983a',gl:'#b0bd4e',gx:'#6f8a33',s:'#e7b579',sd:'#d9a466',sl:'#f0c690',w:'#4f97d0',wl:'#86c0ea',wd:'#3d7fb8'};
const TEX={};
function tex(kind,v){const k=kind+v;if(TEX[k])return TEX[k];const c=mkc(32,32),x=c.getContext('2d'),r=rnd(v*977+kind.length*131+kind.charCodeAt(0)*7);const P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
 const speck=(n,cols,sz=2)=>{for(let i=0;i<n;i++)P(Math.floor(r()*32/sz)*sz,Math.floor(r()*32/sz)*sz,sz,sz,cols[Math.floor(r()*cols.length)])};
 if(kind==='grass'||kind==='tall'||kind==='flow'){P(0,0,32,32,PAL.g);for(let i=0;i<3;i++){x.globalAlpha=.35;x.fillStyle=r()<.5?PAL.gd:PAL.gl;x.beginPath();x.ellipse(r()*32,r()*32,4+r()*7,3+r()*5,0,0,7);x.fill()}x.globalAlpha=1;speck(70,[PAL.gd,PAL.gl,'#a6b444','#8f9f38'],1);for(let i=0;i<3;i++){const a=Math.floor(r()*29),b=Math.floor(r()*29);P(a,b,1,3,PAL.gx);P(a+2,b+1,1,2,PAL.gx);P(a+1,b,1,1,'#c3cf5a')}
  if(kind==='flow')for(let i=0;i<4;i++){const a=2+Math.floor(r()*26),b=2+Math.floor(r()*26),col=['#f2f0e6','#f6c445','#e86a6a','#e79ad0'][Math.floor(r()*4)];P(a,b,3,3,col);P(a+1,b+1,1,1,'#f7d24a')}
  if(kind==='tall')for(let y=0;y<32;y+=8)for(let xx=(y%16?0:4);xx<32;xx+=8){P(xx,y+2,2,6,'#557528');P(xx+2,y,2,8,'#74922f');P(xx+4,y+3,2,5,'#557528');P(xx+2,y,2,2,'#c3cf5a')}}
 else if((kind==='sand'||kind==='path')&&IMG.ground){x.drawImage(IMG.ground,(v%9)*32,32,32,32,0,0,32,32)}
 else if(kind==='sand'||kind==='path'){P(0,0,32,32,PAL.s);speck(22,[PAL.sd,PAL.sl,'#d8b77e']);for(let i=0;i<3;i++){const a=Math.floor(r()*28),b=Math.floor(r()*28);P(a,b,3,2,'#b99a66');P(a,b,1,1,'#f4e2bd')}}
 else if(kind==='water'){P(0,0,32,32,PAL.w);for(let i=0;i<5;i++){const a=Math.floor(r()*26),b=Math.floor(r()*30);P(a,b,6,1,PAL.wl)}speck(8,[PAL.wd])}
 else if(kind==='marble'){P(0,0,32,32,'#efebe2');speck(14,['#e4dfd3','#f7f4ee']);P(0,31,32,1,'#ddd7c8');P(31,0,1,32,'#ddd7c8');x.strokeStyle='#d9d3c4';x.beginPath();x.moveTo(r()*32,0);x.quadraticCurveTo(r()*32,16,r()*32,32);x.stroke()}
 else if(kind==='green'){x.drawImage(tex('marble',v),0,0);P(0,11,32,10,'#2fbf6a');P(0,14,32,4,'#9af2c0')}
 else if(kind==='carpet'){P(0,0,32,32,'#2c6a55');speck(40,['#28624e','#317461'],1);P(0,0,32,1,'#b89a52');P(3,6,26,26,'#2f705a');P(5,4,22,2,'#2f705a');P(9,2,14,2,'#2f705a');x.strokeStyle='#a98c4a';x.lineWidth=1;x.beginPath();x.moveTo(3.5,32);x.lineTo(3.5,8);x.quadraticCurveTo(16,-2,28.5,8);x.lineTo(28.5,32);x.stroke();P(15,14,2,2,'#c9a85a')}
 else if(kind==='floor'){if(SP.floorTex)x.drawImage(SP.floorTex,(v%3)*32,0,32,32,0,0,32,32);else P(0,0,32,32,'#b07a48')}
 else if(kind==='wall'){P(0,0,32,32,'#efe2c6');speck(10,['#e6d6b6','#f6ecd6']);P(0,24,32,8,'#8a5a32');P(0,24,32,2,'#a8743f')}
 else if(kind==='sky'){P(0,0,32,32,'#0e1842');speck(3,['#ffffff','#ffe9a0'],1)}
 else if(kind==='rock'){P(0,0,32,32,PAL.s);x.fillStyle='#a88a62';x.beginPath();x.ellipse(16,18,14,11,0,0,7);x.fill();x.fillStyle='#c8a982';x.beginPath();x.ellipse(13,14,8,6,0,0,7);x.fill();x.fillStyle='#8a6e4c';x.fillRect(6,26,20,3)}
 else if(kind==='safa'){P(0,0,32,32,'#c4ab88');speck(30,['#b39a76','#d6c2a0','#a88f6c'],3)}
 else if(kind==='farm'){if(SP.farm)x.drawImage(SP.farm,(v%2)*40+6,(Math.floor(v/2)%2)*30+6,32,32,0,0,32,32);else P(0,0,32,32,'#7a5a30')}
 else if(kind==='stone'){if(SP.stone1)x.drawImage(SP.stone1,0,0,44,41,0,0,32,32);else P(0,0,32,32,'#c8b48c')}
 else if(kind==='stone2'){if(SP.stone2)x.drawImage(SP.stone2,0,0,46,40,0,0,32,32);else P(0,0,32,32,'#b48a5a')}
 else if(kind==='black'){P(0,0,32,32,'#000')}
 else if(kind==='mat'){x.drawImage(tex('floor',v),0,0);if(SP.mat)x.drawImage(SP.mat,6,0,40,26,0,4,32,22)}
 else if(kind==='board'){x.drawImage(tex('wall',v),0,0);P(0,3,32,19,'#6a4424');P(2,5,28,15,'#2f5a44');P(5,8,12,1,'#e6f6ff');P(5,12,18,1,'#cfe7d9');P(8,16,9,1,'#cfe7d9')}
 else if(kind==='win'){x.drawImage(tex('wall',v),0,0);P(7,4,18,16,'#6b4a2e');P(9,6,14,12,'#a8daf5');P(9,6,6,4,'#e6f6ff');P(15,6,2,12,'#6b4a2e')}
 else if(kind==='basin'){x.drawImage(tex('floor',v),0,0);P(3,10,26,18,'#8e9aa8');P(5,12,22,10,'#5aa8e0');P(7,13,8,2,'#bfe6ff');P(14,0,4,11,'#c0c0c8');P(11,7,10,2,'#9a9aa6')}
 else if(kind==='minbar'){x.drawImage(tex('wall',v),0,0);P(4,4,24,28,'#8a5a30');for(let i=0;i<3;i++)P(6,8+i*8,20,3,'#c08a50');P(12,0,8,5,'#2e8b6a')}
 TEX[k]=c;return c}
const GROUND={'.':'grass',',':'tall','F':'flow',':':'path','z':'sand','~':'water','y':'marble','g':'green','k':'carpet','f':'floor','x':'mat','w':'wall','*':'sky','Y':'safa','C':'farm','0':'black','q':'stone','r':'stone2','a':'board','o':'win','u':'basin','j':'minbar','X':'rock'};
const OBJCH={T:1,U:1,b:1,P:1,'#':1,N:1,L:1,d:1,h:1,t:1,X:0};
function objSprite(ch,v){
 if(ch==='T'){const l=['treeB','treeR','treeS','treeB','pine1','treeR','pine2','treeB'];return SP[l[v%l.length]]}
 return SP[{U:'well',b:'bench',P:'sign','#':'fence',L:'shelf',d:'desk',h:'garch',t:'ctable'}[ch]]}
const tentC=(()=>{const c=mkc(32,32),x=c.getContext('2d');x.fillStyle='#fbfbf7';x.beginPath();x.moveTo(2,30);x.lineTo(16,4);x.lineTo(30,30);x.fill();x.fillStyle='#dcd8cc';x.beginPath();x.moveTo(16,4);x.lineTo(30,30);x.lineTo(16,30);x.fill();x.fillStyle='#8d8270';x.fillRect(13,20,6,10);return c})();
function buildPre(m){const W=m.w*32,H=m.h*32,c=mkc(W,H),x=c.getContext('2d');m.objs=(m.extra||[]).slice();
 const base=GROUND[m.base||'.']||'grass';
 for(let ty=0;ty<m.h;ty++)for(let tx=0;tx<m.w;tx++){const ch=m.t[ty][tx],v=(tx*7+ty*13+tx*ty)&7;const gk=GROUND[ch];
  x.drawImage(tex(gk||base,v),tx*32,ty*32);
  if(gk==='path'||gk==='sand'){}
  if(ch==='N'){x.drawImage(tex(base,v),tx*32,ty*32);m.objs.push({c:tentC,x:tx*16+8,y:ty*16+16,w:16,h:16})}
  else if(OBJCH[ch]){const s=objSprite(ch,v);if(s){let w=s.width/2,h=s.height/2;
   if(ch==='#'){m.objs.push({c:s,x:tx*16+8,y:ty*16+13,w:16,h:h*16/w,crop:1});continue}
   if(ch==='L'){w=16;h=17}if(ch==='d'){w=16;h=10}if(ch==='U'){w=24;h=23.7}if(ch==='t'){w=24;h=12}if(ch==='h'){w=18;h=18}
   m.objs.push({c:s,x:tx*16+8,y:ty*16+(ch==='h'?14:15),w,h})}}}
 // soft path edges
 x.globalAlpha=.35;for(let ty=0;ty<m.h;ty++)for(let tx=0;tx<m.w;tx++){const ch=m.t[ty][tx];if(GROUND[ch]!=='path')continue;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=(m.t[ty+dy]||[])[tx+dx];if(n&&GROUND[n]==='grass'){x.fillStyle=PAL.s;x.fillRect(tx*32+(dx>0?30:dx<0?-2:0),ty*32+(dy>0?30:dy<0?-2:0),dx?4:32,dy?4:32)}}}x.globalAlpha=1;
 if(m.id==='haram'){const kx=9*32,ky=7*32;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(kx+4,ky+8,96,96);x.fillStyle='#161616';x.fillRect(kx,ky,96,96);x.fillStyle='#232323';for(let i=0;i<8;i++)x.fillRect(kx+i*12+3,ky+4,1,88);x.fillStyle='#d4af37';x.fillRect(kx,ky+14,96,7);x.fillStyle='#f1d47a';x.fillRect(kx,ky+15,96,2);x.fillStyle='#c9a02e';x.fillRect(kx+58,ky+60,18,30);x.fillStyle='#e8c55a';x.fillRect(kx+60,ky+62,14,26);x.fillStyle='#b8b8c0';x.beginPath();x.arc(kx+94,ky+94,4,0,7);x.fill()}
 if(m.decor)m.decor(x);
 m.pre=c}
