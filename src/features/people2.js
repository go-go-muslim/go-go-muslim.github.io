/* src/features/people2.js
   The creator's new villagers (assets/art/people2-sprites.png, cut by tools/cut-people2.py) and
   who they play in the story. Each new villager gets look number 100 + n: SP['cf'+f] (front),
   SP['cb'+f] (back) and leg measurements in ARTM.legs, so walking and sitting work as for everyone.
   The looks are switched only once the picture has loaded, so nobody is ever invisible.
   Sheet order (rows of three): 0 old man in a white turban, 1 man in a green djellaba,
   2 man in a blue robe and keffiyeh, 3 woman in a navy hijab, 4 woman in a pink hijab,
   5 old woman in a white hijab, 6 boy with a cap, 7 girl in a hijab, 8 boy with brown hair,
   9 bearded man in a beige qamis, 10 man in a waistcoat, 11–12 firefighters, 13 nurse,
   14 man in an apron.
   (All files share one scope and load in the order of src/manifest.json.) */
const P2F=n=>100+n;
/* role -> villager number */
const P2ROLES={bilal:1,guide:2,teacher:3,fatima:5,anas:6,stuB:7,adam:8,ilyas:10,nurse:13,seller_meat:14};
function p2Apply(){const set=(id,n)=>{const d=NPCDEFS.find(x=>x.id===id);if(d)d.look={f:P2F(n)}};
 for(const k of ['bilal','guide','teacher','fatima'])Object.assign(LK[k],{f:P2F(P2ROLES[k])});
 LK.anas=()=>({f:P2F(P2ROLES.anas)});LK.adam=()=>({f:P2F(P2ROLES.adam)});LK.ilyas=()=>({f:P2F(P2ROLES.ilyas)});LK.stuB={f:P2F(P2ROLES.stuB)};
 for(const id of ['anas','anasF'])set(id,P2ROLES.anas);
 set('adam',P2ROLES.adam);set('ilyas',P2ROLES.ilyas);set('stuB',P2ROLES.stuB);set('nurse',P2ROLES.nurse);
 set('seller_meat',P2ROLES.seller_meat);
 /* look numbers re-cast by features/cast.js */
 Object.assign(LK_HASSAN,{f:39});const v=NPCDEFS.find(x=>x.id==='seller_veg2');if(v)v.look={f:14};const sd=NPCDEFS.find(x=>x.id==='saad');if(sd)sd.look={f:1}}
ARTP.then(()=>loadImg('people2','art/people2-sprites.png')).then(()=>{const im=IMG.people2;if(!im)return;const P=P2DATA.people;
 const cutR=r=>{const [x,y,w,h]=r,c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);return c};
 for(let n=0;n<P.count;n++){const f=P2F(n);
  SP['cf'+f]=cutR(P.rects['pf'+n]);SP['cb'+f]=cutR(P.rects['pb'+n]);SP['pl'+n]=cutR(P.rects['pl'+n]);
  ARTM.legs['cf'+f]=P.legs['pf'+n];ARTM.legs['cb'+f]=P.legs['pb'+n]}
 p2Apply();if(typeof refreshNpcs==='function'&&G&&G.map)refreshNpcs(true)});
/* Abololy's own sheet (assets/art/abololy.png): world frames 'w_*', dream close-ups 'd_*' */
const ABO={};
ARTP.then(()=>loadImg('abololy','art/abololy.png')).then(()=>{const im=IMG.abololy;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(P2DATA.abololy.rects)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);ABO[k]=c}});
