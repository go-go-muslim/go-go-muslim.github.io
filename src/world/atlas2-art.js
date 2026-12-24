/* src/world/atlas2-art.js
   Pictures cut from the second art sheet, assets/art/atlas2.png (the creator's new sheet):
   the hospital with its red crescent, the ambulance and the caretaker's bicycle.
   The sheet has a black background: every dark pixel connected to the edge of a cut becomes
   transparent, so the dark outlines inside a picture are kept.
   To use another picture from the sheet, add its rectangle [x, y, width, height] to A2.
   (All files share one scope and load in the order of src/manifest.json.) */
const A2={hospital:[609,0,302,214],ambulance:[5,359,108,76],bike:[656,388,52,35]};
function cutA2(k){const [x,y,w,h]=A2[k],c=mkc(w,h),cx=c.getContext('2d');cx.drawImage(IMG.atlas2,x,y,w,h,0,0,w,h);
 const d=cx.getImageData(0,0,w,h),p=d.data,seen=new Uint8Array(w*h),st=[];
 const dark=i=>Math.max(p[i*4],p[i*4+1],p[i*4+2])<34;
 for(let i=0;i<w;i++)st.push(i,(h-1)*w+i);for(let j=0;j<h;j++)st.push(j*w,j*w+w-1);
 while(st.length){const i=st.pop();if(seen[i]||!dark(i))continue;seen[i]=1;p[i*4+3]=0;const px=i%w,py=(i/w)|0;
  if(px>0)st.push(i-1);if(px<w-1)st.push(i+1);if(py>0)st.push(i-w);if(py<h-1)st.push(i+w)}
 /* soften the cut edge: a pixel next to the background becomes half transparent if it is quite dark */
 for(let i=0;i<w*h;i++){if(seen[i])continue;const px=i%w,py=(i/w)|0;
  const nb=(px>0&&seen[i-1])||(px<w-1&&seen[i+1])||(py>0&&seen[i-w])||(py<h-1&&seen[i+w]);
  if(nb&&Math.max(p[i*4],p[i*4+1],p[i*4+2])<70)p[i*4+3]=150}
 cx.putImageData(d,0,0);return c}

/* the souk: the new hospital is narrower and taller than the old drawing, so its walls follow the picture */
{const m=MAPS.souk;rect(m,1,1,2,5,'z');rect(m,12,1,1,5,'z');rect(m,3,1,9,5,'H');set(m,7,5,'D');
 for(const e of m.extra){if(e.sp==='hospitalFacade'){e.w=140;e.h=99}if(e.sp==='ambulance'){e.w=44;e.h=31}}}

/* the bicycle in the school scene: the picture, wheels on the ground at y+8 */
drawBike=function(x,y,rider,hamza){const b=SP.bike2;
 if(b){g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y+8.5,22,2,0,0,7);g.fill();g.drawImage(b,x-23,y+8-31,46,31)}
 /* seated sprites: the hips (about 62% down the picture) go on the saddle and on the rear rack */
 const seat=(L,sx,sy)=>{const c=charImg(L,'left',false,0,1);if(c)g.drawImage(c,sx-c.width*.5,sy-c.height*.62,c.width,c.height)};
 if(hamza)seat(playerLook(),x+17,y-13);
 if(rider)seat(LK_HASSAN,x+6,y-15)};

ARTP.then(()=>loadImg('atlas2','art/atlas2.png')).then(()=>{if(!IMG.atlas2)return;
 SP.hospitalFacade=cutA2('hospital');SP.ambulance=cutA2('ambulance');SP.bike2=cutA2('bike');
 MAPS.souk.pre=null;MAPS.souk.objs=null});
