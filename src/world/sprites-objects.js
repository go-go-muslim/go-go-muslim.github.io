/* src/world/sprites-objects.js
   Object sprites (signs, telescope, chests...).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- OBJECTS ---------- */
const OB={
 cat(p,f){p(3,8,9,5,'#e39b4a');p(10,6,4,5,'#e39b4a');p(10,5,1,1,'#e39b4a');p(13,5,1,1,'#e39b4a');p(11,8,1,1,'#2b2135');p(13,8,1,1,'#2b2135');p(1,9+f%2,3,1,'#e39b4a');p(5,9,2,1,'#c07a30');p(8,10,2,1,'#c07a30');p(4,13,1,1,'#e39b4a');p(10,13,1,1,'#e39b4a');p(2,13,3,2,'#bbb');p(2,12,1,1,'#bbb');p(4,12,1,1,'#bbb');p(6,13,3,2,'#f0c080')},
 dog(p,f){p(3,7,8,5,'#b07a4a');p(9,4,5,5,'#b07a4a');p(9,3,2,3,'#7a4a24');p(12,6,1,1,'#2b2135');p(13,8,1,1,'#2b2135');p(13,9,2,2,'#e46070');p(3,12,2,3,'#b07a4a');p(9,12,2,3,'#b07a4a');p(1,5+f%2,3,2,'#b07a4a')},
 sheep(p,f){p(2,5,10,7,'#f6f5ee');p(3,4,8,1,'#f6f5ee');p(3,12,8,1,'#f6f5ee');p(4,6,2,2,'#fff');p(10,4,4,5,'#3a3a3a');p(12,5,1,1,'#fff');p(9,4,2,2,'#e8e8e0');p(4,13,1,2,'#3a3a3a');p(9,13,1,2,'#3a3a3a');p(f%2?5:6,13,1,2,'#3a3a3a')},
 birds(p,f){for(const [x,y] of [[2,8],[9,11],[11,5]]){p(x,y,4,3,'#8a6a4a');p(x+3,y-1,2,2,'#8a6a4a');p(x+4,y-1,1,1,'#2b2135');p(x+5,y,1,1,'#e8b923');p(x+1,y+(f%2?-1:0),2,1,'#5a4030')}},
 rock(p){p(2,6,12,8,'#8e8e9c');p(4,4,8,2,'#8e8e9c');p(4,5,5,3,'#b4b4c2');p(3,12,11,2,'#6e6e7c');p(1,3,3,1,'#6a8a3a');p(12,2,3,1,'#6a8a3a');p(13,3,1,3,'#6a8a3a')},
 ants(p,f){for(let i=0;i<6;i++)p(1+i*2+(f%2),8+(i%2),1,1,'#1a1a1a');p(13,7,2,2,'#f0d8a0')},
 spark(p,f){p(5,6,6,7,'#f3e2b0');p(5,6,6,1,'#c9a24a');p(5,12,6,1,'#c9a24a');p(7,8,3,1,'#b0284a');p(7,10,2,1,'#2b2135')},
 idol(p){p(4,2,8,6,'#9a948a');p(5,3,2,1,'#2b2135');p(9,3,2,1,'#2b2135');p(6,6,4,1,'#6e6a62');p(3,8,10,6,'#8a847a');p(2,13,12,2,'#6e6a62');p(5,9,6,1,'#a8a296')},
 rubble(p){p(2,10,5,4,'#8a847a');p(8,11,6,3,'#9a948a');p(6,13,3,2,'#6e6a62');p(4,8,3,2,'#9a948a')},
 scope(p){p(3,3,10,4,'#c9a24a');p(3,3,10,1,'#f2d27a');p(12,2,2,6,'#8a6a2a');p(7,7,2,2,'#5a5a66');p(5,9,1,6,'#5a5a66');p(10,9,1,6,'#5a5a66');p(7,9,2,6,'#5a5a66')},
 ball(p,f){p(5,8,6,6,'#fff');p(7,10,2,2,'#2b2135');p(5,8,1,1,'#2b2135');p(10,12,1,1,'#2b2135')},
 jamra(p,f,w){const x=8-w;p(x,1,w*2,14,'#d9c39a');p(x,1,w*2,2,'#efe0bf');p(x+w*2-2,1,2,14,'#b49c74');p(x-1,13,w*2+2,2,'#a88f6c')},
 plate(p){p(3,8,10,5,'#fff');p(4,8,8,3,'#d96c2c');p(5,8,2,1,'#f2a050')}
};
const objCache=new Map();
function objSpr(kind,f,extra){const key=kind+f+(extra||'');let c=objCache.get(key);if(c)return c;const base=mkc(16,16),b=base.getContext('2d');const p=(x,y,w,h,col)=>{b.fillStyle=col;b.fillRect(x,y,w,h)};OB[kind](p,f,extra);c=outlined(base);objCache.set(key,c);return c}
