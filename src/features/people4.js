/* src/features/people4.js
   The creator's new people sheet (assets/art/people4.png, cut by tools/cut-people4.py: 15 people, each standing,
   lying, sitting on the floor and on a chair). These people have a front view only, used for every direction
   (they stand still); sitting is made from the standing figure like the other sheets.
   Given to the people of the fields and of the darih of Sidi Lahcen:
   - Fields Road: Ilyas the farmer (man in the brown waistcoat), Yassine the shepherd (the boy with brown hair while
     Hamza is a child, the bearded man in blue with a keffiyeh when they are grown up);
   - the darih: Ssi Kharkhouri the keeper (the man with the moustache and the apron, so he never looks like Grandpa), Si Kaddour (bearded man in green), Lalla Fatna
     (navy hijab), Lalla Zohra (pink hijab), Lalla Shama the candle seller (old woman in the white hijab), and the
     two visitors (the old man in the white turban, who comes once Grandpa has gone home, and the man in blue).
   (All files share one scope and load in the order of src/manifest.json.) */
const P4={};
for(let i=0;i<15;i++)C2LOOK[130+i]='p4n'+i;
ARTP.then(()=>loadImg('people4','art/people4.png')).then(()=>{const im=IMG.people4;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(P4DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);P4[k]=c}
 for(let i=0;i<15;i++){const n='p4n'+i,st=P4['p'+i+'_0'];if(!st)continue;
  for(let k=0;k<9;k++)C2[n+k]=st;for(const k of [6,7,8])C2[n+'L'+k]=st;
  const w=st.width,h=st.height,top=Math.round(h*.64),ft=Math.round(h*.16),c=mkc(w,top+ft),x=c.getContext('2d');
  x.drawImage(st,0,0,w,top,0,0,w,top);x.drawImage(st,0,h-ft,w,ft,0,top,w,ft);C2[n+'sitF']=c;
  const b=mkc(w,Math.round(h*.72));b.getContext('2d').drawImage(st,0,0,w,b.height,0,0,w,b.height);C2[n+'sitB']=b}});
{const set=(id,get)=>{const d=NPCDEFS.find(n=>n.id===id);if(d)Object.defineProperty(d,'look',{get,set:()=>{},configurable:true})};
 const yassineLook=()=>({f:kid()?138:132});
 set('ilyas',()=>({f:140}));set('yassine',yassineLook);LK.ilyas=()=>({f:140});LK.yassine=yassineLook;
 for(const [id,f] of [['hmad',144],['kaddour',131],['vis2',132],['fatna',133],['zohra',134],['shama',135],['vis1',130]]){set(id,()=>({f}));if(LK[id])LK[id].f=f}}
