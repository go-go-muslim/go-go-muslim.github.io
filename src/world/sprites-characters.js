/* src/world/sprites-characters.js
   Base character sprites and looks.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CHARACTERS ---------- */
function paintChar(b,d,fr,L,blink){
 const p=(x,y,w,h,c)=>{if(w>0&&h>0){b.fillStyle=c;b.fillRect(x,y,w,h)}};
 const E='#2b2135',W='#ffffff',M='#b0605a',sk=L.skin||'#e8b48a',skD=shade(sk,-.13),hr=L.hair||'#2a1a12',hrL=shade(hr,.45);
 const h=L.kid?4:2,t=L.kid?13:11,ihr=!!L.ihram,robe=L.robe||(ihr?'#fbfbf5':null);
 const top=ihr?'#fbfbf5':(robe||L.shirt||'#d04848'),topD=shade(top,-.2),topL=shade(top,.18),pa=L.pants||'#34498a',paD=shade(pa,-.25),sh=L.shoe||'#4a3020';
 const s1=fr===1,s3=fr===3;
 /* legs */
 if(d!=='left'){
  if(robe){p(4,t,8,19-t,top);p(3,16,10,3,top);p(10,t,2,19-t,topD);p(11,16,2,3,topD);p(3,18,10,1,topD);p(5,19-(s1?1:0),2,1,sh);p(9,19-(s3?1:0),2,1,sh)}
  else{const a=s1?1:0,c=s3?1:0;p(5,16,3,3-a,pa);p(8,16,3,3-c,pa);p(7,16,2,1,pa);p(7,17,1,2-a,paD);p(10,16,1,3-c,paD);p(4,19-a,3,1,sh);p(9,19-c,3,1,sh)}
 }else{
  if(robe){p(4,t,7,19-t,top);p(3,16,9,3,top);p(8,t,3,19-t,topD);p(3,18,9,1,topD);if(s1||s3){p(2,19,3,1,sh);p(9,19,3,1,shade(sh,-.2))}else p(5,19,4,1,sh)}
  else if(s1||s3){p(4,16,2,3,pa);p(3,19,3,1,sh);p(8,16,2,3,paD);p(8,19,3,1,shade(sh,-.25));p(6,16,2,1,pa)}
  else{p(6,16,3,3,pa);p(8,16,1,3,paD);p(5,19,4,1,sh)}
 }
 /* torso & arms */
 if(d!=='left'){
  if(!robe){p(4,t,8,16-t,top);p(10,t,2,16-t,topD);p(5,t+1,2,1,topL)}else p(5,t+1,2,1,topL);
  if(L.belt)p(4,15,8,1,L.belt);
  const aL=s1?1:s3?-1:0;
  p(3,t,1,4,d==='down'?top:topD);p(12,t,1,4,d==='down'?topD:top);p(3,t+4+aL,1,1,sk);p(12,t+4-aL,1,1,sk);
  if(d==='down'&&!ihr&&!L.hijab){p(7,t,2,1,skD)}
  if(ihr&&d==='down'){p(4,t,3,2,sk);p(3,t,1,2,sk);p(4,t+2,3,1,skD)}
  if(ihr&&d==='up'){p(9,t,3,2,sk);p(12,t,1,2,sk)}
 }else{
  if(!robe){p(5,t,6,16-t,top);p(9,t,2,16-t,topD)}
  if(ihr){p(5,t,3,2,sk)}
  const ax=s1?4:s3?8:6;p(ax,t,2,4,topD);p(ax,t+4,2,1,sk);
 }
 /* head */
 const eyes=(x1,x2,y)=>{if(blink){p(x1,y+1,2,1,E);p(x2,y+1,2,1,E)}else{p(x1,y,2,2,W);p(x1+1,y,1,2,E);p(x2,y,2,2,W);p(x2,y,1,2,E)}if(L.glasses){p(x1-1,y-1,4,1,E);p(x2-1,y-1,4,1,E);p(x1-1,y,1,2,E);p(x2+2,y,1,2,E)}};
 const hj=L.hijab,hjD=hj&&shade(hj,-.2),hjL=hj&&shade(hj,.18);
 if(d==='down'){
  if(hj){p(5,h,6,1,hj);p(4,h+1,8,1,hj);p(3,h+2,10,8,hj);p(2,h+6,12,4,hj);p(3,h+9,10,2,hjD);p(5,h+1,3,1,hjL);
   p(5,h+3,6,5,sk);p(6,h+8,4,1,sk);p(10,h+4,1,4,skD);eyes(5,9,h+4);p(7,h+7,2,1,M);p(5,h+6,1,1,'#f2a08f');p(10,h+6,1,1,'#f2a08f')}
  else{
   p(4,h+2,8,7,sk);p(5,h+9,6,1,sk);p(11,h+3,1,6,skD);p(3,h+4,1,2,sk);p(12,h+4,1,2,skD);
   p(5,h,6,1,hr);p(4,h+1,8,2,hr);p(3,h+2,1,2,hr);p(12,h+2,1,2,hr);p(4,h+3,3,1,hr);p(9,h+3,3,1,hr);p(4,h+3,1,1,hr);p(5,h+1,3,1,hrL);
   if(L.long){p(3,h+2,1,9,hr);p(12,h+2,1,9,hr);p(2,h+5,1,6,hr);p(13,h+5,1,6,hr)}
   eyes(5,9,h+4);
   if(L.beard){p(4,h+6,8,3,L.beard);p(5,h+9,6,1,L.beard);p(4,h+4,1,2,L.beard);p(11,h+4,1,2,L.beard);p(7,h+7,2,1,M);p(5,h+6,6,1,sk);p(6,h+6,4,1,L.beard)}
   else{p(7,h+7,2,1,M);p(5,h+6,1,1,'#f2a08f');p(10,h+6,1,1,'#f2a08f')}
  }
 }else if(d==='up'){
  if(hj){p(5,h,6,1,hj);p(4,h+1,8,1,hj);p(3,h+2,10,8,hj);p(2,h+6,12,4,hj);p(3,h+9,10,2,hjD);p(5,h+1,4,2,hjL)}
  else{p(5,h,6,1,hr);p(4,h+1,8,8,hr);p(3,h+2,1,4,hr);p(12,h+2,1,4,hr);p(3,h+4,1,2,sk);p(12,h+4,1,2,sk);p(5,h+1,3,2,hrL);p(6,h+9,4,1,skD);
   if(L.long){p(3,h+2,10,9,hr);p(2,h+5,12,6,hr);p(5,h+1,3,2,hrL)}
   if(L.beard){p(4,h+7,1,2,L.beard);p(11,h+7,1,2,L.beard)}}
 }else{
  if(hj){p(4,h,7,1,hj);p(3,h+1,9,9,hj);p(4,h+9,8,2,hjD);p(5,h+1,3,1,hjL);p(3,h+3,4,5,sk);p(2,h+5,1,1,sk);
   if(blink)p(3,h+5,2,1,E);else{p(3,h+4,2,2,W);p(3,h+4,1,2,E)}p(3,h+7,1,1,M)}
  else{
   p(4,h+2,6,7,sk);p(3,h+4,1,4,sk);p(2,h+5,1,1,sk);p(5,h+9,4,1,sk);
   p(5,h,6,1,hr);p(4,h+1,8,2,hr);p(7,h+3,5,3,hr);p(10,h+6,2,2,hr);p(4,h+3,2,1,hr);p(5,h+1,3,1,hrL);p(8,h+4,1,2,skD);
   if(L.long)p(8,h+3,4,8,hr);
   if(blink)p(3,h+5,2,1,E);else{p(3,h+4,2,2,W);p(3,h+4,1,2,E)}
   if(L.glasses){p(2,h+3,4,1,E);p(2,h+4,1,2,E)}
   if(L.beard){p(3,h+6,5,3,L.beard);p(4,h+9,4,1,L.beard);p(3,h+7,2,1,M)}else p(3,h+7,2,1,M);
  }
 }
 const side=d==='left';
 if(L.kufi&&!hj){p(4,h-1,side?7:8,2,L.kufi);p(4,h+1,side?7:8,1,L.kufi);p(5,h,2,1,shade(L.kufi,-.1));p(9,h,1,1,shade(L.kufi,-.1))}
 if(L.turban&&!hj){const tb=L.turban;p(3,h-1,side?9:10,4,tb);p(4,h-1,side?7:8,1,shade(tb,.15));p(3,h+1,side?9:10,1,shade(tb,-.12));p(side?9:6,h,2,1,shade(tb,-.12))}
}
function outlined(src){const sil=mkc(src.width,src.height),s=sil.getContext('2d');s.drawImage(src,0,0);s.globalCompositeOperation='source-in';s.fillStyle='#2b2135';s.fillRect(0,0,sil.width,sil.height);const c=mkc(src.width,src.height),o=c.getContext('2d');for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])o.drawImage(sil,dx,dy);o.drawImage(src,0,0);return c}
const sprCache=new Map();
function charSpr(L,dir,fr,blink){const key=JSON.stringify(L)+dir+fr+(blink?'b':'');let c=sprCache.get(key);if(c)return c;const base=mkc(16,22);paintChar(base.getContext('2d'),dir==='right'?'left':dir,fr,L,blink);let src=base;if(dir==='right'){src=mkc(16,22);const m=src.getContext('2d');m.translate(16,0);m.scale(-1,1);m.drawImage(base,0,0)}c=outlined(src);sprCache.set(key,c);return c}
