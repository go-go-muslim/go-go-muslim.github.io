/* src/features/village-well.js
   The small village well, drawn in depth.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- the village well: smaller, and drawn in depth ---------- */
const WELLS=new Image();WELLS.onload=()=>{const c=mkc(WELLS.width,WELLS.height);c.getContext('2d').drawImage(WELLS,0,0);SP.wellS=c;if(MAPS.village)MAPS.village.objs=null};
WELLS.src='art/well.png';
{const m=MAPS.village;set(m,22,11,'.');set(m,23,11,'.');set(m,23,12,'.');set(m,22,12,'U');m.extra.push({sp:'wellS',x:22*16+8,y:12*16+15,w:23,h:31})}
ARTP.then(()=>{hoodify();if(MAPS.village)MAPS.village.objs=null});
