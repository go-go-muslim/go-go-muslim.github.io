/* src/world/map-fixes.js
   Corrections to the collision grids, found with the map audit (tests/map_audit.py draws every
   map with its blocked tiles in red). Runs after every map has been built.
   (All files share one scope and load in the order of src/manifest.json.) */
{
 /* 1. tiles that blocked Hamza with nothing drawn on them */
 set(MAPS.village,22,10,'.');set(MAPS.village,23,10,'.');   /* grass beside the path below the mosque */
 set(MAPS.bedroom,8,3,'.');                                 /* floor in front of the wardrobe */
 set(MAPS.forest,16,4,'.');                                 /* empty grass near the hut */

 /* 2. exits on the left and right edges of a map: a tree just above or below the exit hides the
       path under its leaves, so the way out looks closed. Replace those trees with grass. */
 for(const id in MAPS){const m=MAPS[id];if(m.paint)continue;
  for(const w of m.warps){if(w.x!==0&&w.x!==m.w-1)continue;
   for(const dy of [-1,1]){const y=w.y+dy;if(y<0||y>=m.h||m.warps.some(o=>o.x===w.x&&o.y===y))continue;
    if(m.t[y][w.x]==='T')set(m,w.x,y,'.')}}}

 /* 3. the forest path to Lookout Hill is two tiles wide: both lead out (the upper one is the one you see) */
 {const f=MAPS.forest,w=f.warps.find(o=>o.x===23&&o.y===8);if(w&&!f.warps.some(o=>o.x===23&&o.y===7))f.warps.push({...w,y:7});set(f,22,9,'.');set(f,23,9,'.')}
}
