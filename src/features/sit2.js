/* src/features/sit2.js
   The creator's sitting poses (assets/art/sit2.png, cut by tools/cut-sit.py) for the 13 main and secondary
   characters: on a chair, sofa or bench, and on the floor (cross-legged, or kneeling seen from the side),
   each from the front, the back and both sides (the left side is the right side mirrored).
   The floor is used in the mosque, on Lookout Hill (Grandpa's blanket) and at the forest picnic; everywhere
   else people sit on a seat. (All files share one scope and load in the order of src/manifest.json.) */
const S2={};const FLOOR_MAPS=new Set(['mosque','hill','forest']);
ARTP.then(()=>loadImg('sit2','art/sit2.png')).then(()=>{const im=IMG.sit2;if(!im)return;
 for(const [k,[x,y,w,h]] of Object.entries(SIT2DATA)){const c=mkc(w,h);c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);S2[k]=c}
 for(const k of Object.keys(S2))if(k.endsWith('2')||k.endsWith('5'))S2[k+'L']=mirror(S2[k])});
{const _ci=charImg;charImg=function(L,dir,moving,phase,sit){if(sit){const n=L&&C2LOOK[L.f];if(n&&S2[n+'0']){const b=FLOOR_MAPS.has(G.map)?3:0;
  return dir==='up'?S2[n+(b+1)]:dir==='right'?S2[n+(b+2)]:dir==='left'?S2[n+(b+2)+'L']:S2[n+b]}}
 return _ci(L,dir,moving,phase,sit)}}
