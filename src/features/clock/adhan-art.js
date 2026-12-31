/* src/features/clock/adhan-art.js
   The adhan scene in the creator's art (Dec 31): the top of the village minaret (assets/art/adhan-minaret.png, its sky
   transparent so the live sky shows behind it) and Uncle Bilal on the balcony, fingers in his ears (at-Tirmidhi 197),
   his mouth moving while he calls, turning his face to his right at "Hayya 'ala s-salah" and to his left at
   "Hayya 'ala l-falah" (al-Bukhari 634, Muslim 503); the parapet is drawn again in front of him.
   (All files share one scope and load in the order of src/manifest.json.) */
const ADH={};
ARTP.then(()=>Promise.all([loadImg('adhanMinaret','art/adhan-minaret.png'),loadImg('adhanParapet','art/adhan-parapet.png'),loadImg('adhanBilal','art/adhan-bilal.png')])).then(()=>{const im=IMG.adhanBilal;if(!im)return;
 for(const k in ADHANDATA.bilal){const [x,y,w,h]=ADHANDATA.bilal[k];const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);ADH[k]=c}});
function adhanArt(st,t,gm,night){if(!IMG.adhanMinaret||!IMG.adhanParapet||!ADH.b0)return false;
 /* the minaret a little left and lower, so the speech bubble on the right leaves Bilal free */
 const OX=-24,OY=22,PY=ADHANDATA.parapetY+OY;g.drawImage(IMG.adhanMinaret,OX,OY,160,144);
 /* Bilal: which picture */
 const i=st.i,hayyaS=i===6||i===7,hayyaF=i===8||i===9,ph=Math.floor(t/160)%4;
 const k=st.done?'b5':!st.talking?'b2':hayyaS?'b3':hayyaF?'b4':['b0','b1','b0','b2'][ph];
 const c=ADH[k],h=40,w=c.width*h/c.height,cx=66+OX,base=PY+4;
 g.drawImage(c,cx-w/2,base-h,w,h);
 g.drawImage(IMG.adhanParapet,OX,PY,160,144-ADHANDATA.parapetY);
 if(night){g.fillStyle='rgba(12,16,44,.45)';g.fillRect(0,0,160,144);g.fillStyle='rgba(120,255,160,.25)';g.fillRect(26+OX,PY-1,82,2)}
 adhanOverlay(st,t,gm,cx+(hayyaS?-6:hayyaF?6:0),base-h+17);return true}
