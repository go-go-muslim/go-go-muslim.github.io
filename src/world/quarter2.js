/* src/world/quarter2.js
   The quarter's buildings from the creator's new sheet (assets/art/atlas2.png): Nour School becomes the
   madrasa building, Adam's house the green house and Ammi Driss's house the brown one. Each picture is
   placed so its door stays on the old doorway tile; the walls are worked out from the picture's
   outline (a tile is a wall when the building covers the lower half of it).
   (All files share one scope and load in the order of src/manifest.json.) */
const Q2=[{old:'houseBlue',key:'a2school',rect:[259,4,314,200],door:[103,196],tile:[4,6],box:[2,2,6,5]},
 {old:'houseGreen',key:'a2green',rect:[939,220,209,137],door:[64,124],tile:[11,6],box:[10,2,5,5]},
 {old:'houseBrown',key:'a2brown',rect:[713,218,216,140],door:[72,124],tile:[24,6],box:[21,2,6,5]}];
ARTP.then(()=>loadImg('atlas2','art/atlas2.png')).then(()=>{if(!IMG.atlas2)return;const m=MAPS.quarter;
 for(const q of Q2){A2[q.key]=q.rect;const c=SP[q.key]=cutA2(q.key);const e=(m.extra||[]).find(o=>o.sp===q.old);if(!e)continue;
  const w=q.rect[2]/2,h=q.rect[3]/2,dx=(q.tile[0]+.5)*16,db=(q.tile[1]+1)*16;
  const left=dx-q.door[0]/2,top=db-q.door[1]/2;Object.assign(e,{sp:q.key,x:left+w/2,y:top+h,w,h});
  /* the old walls go, the new outline decides */
  const [bx,by,bw,bh]=q.box;for(let y=by;y<by+bh;y++)for(let x=bx;x<bx+bw;x++)m.t[y][x]='.';
  const al=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
  for(let ty=Math.max(1,Math.floor(top/16));ty<=Math.min(m.h-2,Math.floor((top+h)/16));ty++)for(let tx=Math.max(1,Math.floor(left/16));tx<=Math.min(m.w-2,Math.floor((left+w)/16));tx++){
   let n=0,on=0;for(let py=ty*16+8;py<ty*16+16;py++)for(let px=tx*16;px<tx*16+16;px++){const sx=Math.round((px-left)*2),sy=Math.round((py-top)*2);
    if(sx<0||sy<0||sx>=c.width||sy>=c.height)continue;n++;if(al[(sy*c.width+sx)*4+3]>128)on++}
   if(n&&on/128>.4&&m.t[ty][tx]!=='P')m.t[ty][tx]='H'}
  m.t[q.tile[1]][q.tile[0]]='D';if(m.t[q.tile[1]+1][q.tile[0]]==='H')m.t[q.tile[1]+1][q.tile[0]]=':'}
 m.pre=null;m.objs=null});
