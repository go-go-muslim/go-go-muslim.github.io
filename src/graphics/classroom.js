/* src/graphics/classroom.js
   Classroom furniture sprites.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- modern classroom: whiteboard, teacher's desk, student desks and chairs ---------- */
const SCH={board:null};
const mkSp=(w,h,f)=>{const c=mkc(w,h);f(c.getContext('2d'));return c};
SP.whiteboard=mkSp(132,52,x=>{x.fillStyle='rgba(0,0,0,.18)';x.fillRect(4,6,128,44);x.fillStyle='#9aa3ad';x.fillRect(0,0,128,44);x.fillStyle='#fbfcfd';x.fillRect(4,4,120,36);
 x.fillStyle='rgba(180,200,220,.35)';x.fillRect(10,8,40,3);x.fillStyle='#7d868f';x.fillRect(6,42,116,4);x.fillStyle='#d23b3b';x.fillRect(20,40,10,2);x.fillStyle='#2a5bd0';x.fillRect(34,40,10,2);x.fillStyle='#222';x.fillRect(48,40,10,2)});
SP.tdesk=mkSp(66,40,x=>{x.fillStyle='rgba(0,0,0,.2)';x.fillRect(4,34,60,5);x.fillStyle='#8a6440';x.fillRect(2,14,62,22);x.fillStyle='#c79a63';x.fillRect(0,6,66,12);x.fillStyle='#e0b67c';x.fillRect(0,6,66,3);
 x.fillStyle='#6f4f31';x.fillRect(4,18,26,16);x.fillStyle='#a7794b';x.fillRect(8,22,18,3);x.fillStyle='#3b6fb6';x.fillRect(44,2,14,6);x.fillStyle='#f4f4f4';x.fillRect(46,3,10,4);x.fillStyle='#d23b3b';x.fillRect(16,4,8,3)});
SP.sdesk=mkSp(66,34,x=>{x.fillStyle='rgba(0,0,0,.18)';x.fillRect(4,28,60,5);x.fillStyle='#7f8a93';x.fillRect(5,12,3,18);x.fillRect(58,12,3,18);x.fillStyle='#d8b07a';x.fillRect(0,4,66,12);x.fillStyle='#ecc995';x.fillRect(0,4,66,3);x.fillStyle='#b58a55';x.fillRect(0,15,66,2);
 x.fillStyle='#fff';x.fillRect(10,6,12,7);x.fillStyle='#9ab';x.fillRect(12,8,8,1);x.fillRect(12,10,6,1);x.fillStyle='#f2c12e';x.fillRect(42,8,10,2)});
SP.chair=mkSp(28,14,x=>{x.fillStyle='#2f66b3';x.fillRect(2,0,24,7);x.fillStyle='#4f86d3';x.fillRect(2,0,24,2);x.fillStyle='#6b7480';x.fillRect(4,7,3,7);x.fillRect(21,7,3,7)});
{const m=MAPS.school;m.extra=[{sp:'whiteboard',x:5.5*16,y:2*16+10,w:66,h:26},{sp:'tdesk',x:9*16,y:3*16+15,w:33,h:20}];
 for(const [dx,dy] of [[2,4],[8,4],[2,6],[8,6]])m.extra.push({sp:'sdesk',x:dx*16,y:dy*16+14,w:33,h:17});
 for(const [cx2,cy2] of [[1,5],[2,5],[7,5],[8,5],[1,7],[2,7],[7,7],[8,7]])m.extra.push({sp:'chair',x:cx2*16+8,y:cy2*16+15.6,w:14,h:7,yo:1});}
