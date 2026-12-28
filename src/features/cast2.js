/* src/features/cast2.js
   The creator's main characters (assets/art/cast2.png, cut by tools/cut-cast2.py): Hamza, Dad, Mom,
   Grandpa, Imam Yusuf, Uncle Bilal, Mr. Joseph, Lalla Fatima, Ammi Driss, Adam, Adam's father, Karim
   and Abololy, each with real walking frames facing front, back and right
   (left is the right side mirrored). Sitting is made from the front or back standing frame.
   Other people keep their cast.png figures until their own sheets arrive.
   (All files share one scope and load in the order of src/manifest.json.) */
const C2LOOK={0:'hamza',6:'dad',15:'mom',41:'grandpa',40:'imam',43:'bilal',27:'joseph',29:'fatima',42:'driss',1:'adam',4:'adamdad',2:'karim',147:'anas'};
/* inside the mosque everyone is barefoot: the creator's barefoot sheets are the same people with the name + 'B' */
const BAREFOOT_MAPS=new Set(['mosque']);
const c2name=n=>n&&BAREFOOT_MAPS.has(G.map)&&C2[n+'B0']?n+'B':n;
const C2={};
ARTP.then(()=>loadImg('cast2','art/cast2.png')).then(()=>{const im=IMG.cast2;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(CAST2DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);C2[k]=c}
 for(const n of [...new Set(Object.values(C2LOOK))].flatMap(n=>[n,n+'B'])){const st=C2[n+'0'],bk=C2[n+'3'];if(!st)continue;
  /* sitting, seen from the front: upper body, then the feet tucked just below the lap */
  {const w=st.width,h=st.height,top=Math.round(h*.64),ft=Math.round(h*.16),c=mkc(w,top+ft),x=c.getContext('2d');
   x.drawImage(st,0,0,w,top,0,0,w,top);x.drawImage(st,0,h-ft,w,ft,0,top,w,ft);C2[n+'sitF']=c}
  /* sitting, seen from behind: the seat hides the legs */
  {const w=bk.width,h=bk.height,top=Math.round(h*.72),c=mkc(w,top);c.getContext('2d').drawImage(bk,0,0,w,top,0,0,w,top);C2[n+'sitB']=c}
  for(const i of [6,7,8])C2[n+'L'+i]=mirror(C2[n+i])}
 C2.abololyL6=mirror(C2.abololy6);if(C2.abololyB6)C2.abololyBL6=mirror(C2.abololyB6)});
{const _ci=charImg;
 charImg=function(L,dir,moving,phase,sit){const n=c2name(L&&C2LOOK[L.f]);
  if(n&&C2[n+'0']){
   if(sit)return C2[n+(dir==='up'?'sitB':'sitF')];
   const k=moving?[1,0,2,0][Math.floor(frameOf(moving,phase)/2)%4]:0;
   if(dir==='up')return C2[n+(3+k)];
   if(dir==='right')return C2[n+(6+k)];
   if(dir==='left')return C2[n+'L'+(6+k)];
   return C2[n+k]}
  return _ci(L,dir,moving,phase,sit)}}
/* Abololy at the gym: he faces you, turns to the bar, faces you again, turns the other way */
aboDraw=function(x,y){const ph=(clock/1000)%6;
 const c=G.map==='mosque'?(C2.abololyB3||C2.abololy3):ph<2?C2.abololy0:ph<3.6?C2.abololy6:ph<4.3?C2.abololy0:C2.abololyL6;
 if(!c)return strongman(x,y);
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+8,y+15,8,2.2,0,0,7);g.fill();
 const w=c.width/2,h=c.height/2;g.drawImage(c,x+8-w/2,y+15.6-h,w,h)};
