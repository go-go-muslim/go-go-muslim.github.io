/* src/world/village2.js
   The village with the creator's new buildings (assets/art/village2.png and village2-data.js, made by
   tools/build-village.py): Hamza's home is the red-roofed house, Mr. Joseph's the blue one, and the
   new mosque, fountain, benches, stalls and cart. Walls follow the new outlines; the map's outer edge
   stays as it was. Switched on once the picture has loaded.
   (All files share one scope and load in the order of src/manifest.json.) */
ARTP.then(()=>loadImg('village2','art/village2.png')).then(()=>{if(!IMG.village2)return;const m=MAPS.village;
 const inside=(x,y)=>x>0&&y>0&&x<m.w-1&&y<m.h-1;
 for(const [x,y] of VILLAGE2.open)if(inside(x,y))m.t[y][x]='.';
 for(const [x,y] of VILLAGE2.block)if(inside(x,y))m.t[y][x]='#';
 /* doors: home (5,6), Mr. Joseph's moves one tile right to his new door (2,11), the mosque (20,7) */
 m.t[6][5]='D';m.t[11][1]='#';m.t[11][2]='D';m.t[7][20]='G';
 for(const w of m.warps)if(w.x===1&&w.y===11)w.x=2;
 for(const w of MAPS.joseph.warps)if(w.to==='village'&&w.tx===1)w.tx=2;
 m.paint.img='village2';m.pre=null;m.objs=null});
