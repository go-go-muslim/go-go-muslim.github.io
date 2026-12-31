/* src/world/furniture-layout.js — the furniture and objects of each map, written by the map editor
   (editor.html → Furniture). Each piece: sp = picture (r3_ rooms, h3_ house, hq_ hospital, hl_ hill, fa_ farm,
   sh_ shrine), x = centre and y = bottom, in squares; w, h = size in half-pixels (a square is 16);
   z:-999 = on the floor / wall (under everyone), dz = depth shift from y. Walls and blocked squares stay in each
   map's grid. (All files share one scope and load in the order of src/manifest.json.) */
const FURN={
 "home":[
  {"sp":"h3_sofaS","x":2.6,"y":5.05,"w":48,"h":28.5},
  {"sp":"h3_tv","x":6.2,"y":5.05,"w":43,"h":36},
  {"sp":"h3_clock","x":4.45,"y":3.3,"w":14.5,"h":15,"z":0},
  {"sp":"h3_rugT","x":2.3,"y":8.3,"w":43,"h":28,"z":-999},
  {"sp":"h3_table","x":5,"y":8.6,"w":48,"h":38},
  {"sp":"h3_plant","x":1.4,"y":11,"w":26,"h":37},
  {"sp":"h3_lamp","x":7.35,"y":11,"w":13.5,"h":37},
  {"sp":"h3_fridge","x":9.6,"y":5.05,"w":18,"h":37.5},
  {"sp":"h3_stove","x":10.85,"y":5.05,"w":23,"h":36},
  {"sp":"h3_sink","x":12.8,"y":5.05,"w":41,"h":34},
  {"sp":"h3_spices","x":12.8,"y":3.4,"w":29.5,"h":23,"z":0},
  {"sp":"h3_mida","x":11.5,"y":8.2,"w":33,"h":32},
  {"sp":"h3_poufO","x":9.55,"y":8.1,"w":21.5,"h":19},
  {"sp":"h3_poufT","x":13.45,"y":8.1,"w":21.5,"h":19},
  {"sp":"h3_bed1","x":21.1,"y":6.6,"w":25,"h":40.5},
  {"sp":"h3_desk","x":18.95,"y":6.25,"w":40,"h":32},
  {"sp":"h3_wardrobe","x":16.95,"y":10.95,"w":28.5,"h":41.5},
  {"sp":"h3_rugR","x":19.4,"y":9.4,"w":40,"h":37.5,"z":-999},
  {"sp":"h3_rugP","x":21.2,"y":10.6,"w":23,"h":35.5,"z":-999}],
 "joseph":[
  {"sp":"r3_painting","x":7.6,"y":3,"w":22,"h":15.5,"z":-999},
  {"sp":"r3_piano","x":8.6,"y":5,"w":35,"h":35.5},
  {"sp":"r3_bookshelf","x":14.6,"y":5,"w":31,"h":45.5},
  {"sp":"r3_armF","x":12.5,"y":7,"w":19,"h":20,"dz":-10},
  {"sp":"r3_lamp","x":13.5,"y":7,"w":11,"h":32},
  {"sp":"r3_armR","x":10.5,"y":7,"w":18,"h":22.5},
  {"sp":"r3_desk","x":17.9,"y":9,"w":33,"h":27}],
 "adam":[
  {"sp":"r3_rugB","x":4.6,"y":7.6,"w":50,"h":22.5,"z":-999},
  {"sp":"r3_sofaT","x":4.6,"y":5,"w":50,"h":24,"dz":-10},
  {"sp":"r3_tv","x":10.8,"y":5,"w":33,"h":27.5},
  {"sp":"r3_plantS","x":12.6,"y":5,"w":11,"h":15},
  {"sp":"r3_photos","x":16.5,"y":5,"w":22,"h":18.5},
  {"sp":"r3_plantB","x":19.2,"y":5,"w":17,"h":23},
  {"sp":"r3_dining","x":16.5,"y":8.2,"w":48,"h":37.5}],
 "driss":[
  {"sp":"r3_sheepskin","x":10,"y":9.8,"w":23,"h":22,"z":-999},
  {"sp":"r3_sedari","x":5.9,"y":7.2,"w":62,"h":36.5,"dz":-29.2},
  {"sp":"r3_teaTable","x":6.6,"y":8.4,"w":31,"h":30},
  {"sp":"r3_radio","x":12.5,"y":6,"w":17,"h":21},
  {"sp":"r3_chest","x":13.6,"y":9,"w":30,"h":23}],
 "school":[
  {"sp":"r3_whiteboard","x":10.75,"y":3.65,"w":64,"h":38.5,"z":-999},
  {"sp":"r3_mapPoster","x":15.2,"y":3.3,"w":28,"h":18,"z":-999},
  {"sp":"r3_bags","x":2.2,"y":6.4,"w":26,"h":16,"z":-999},
  {"sp":"r3_tdesk","x":16.8,"y":5.9,"w":35,"h":29},
  {"sp":"r3_shelfS","x":18.9,"y":5,"w":25,"h":36},
  {"sp":"r3_globe","x":19.5,"y":7,"w":13,"h":18},
  {"sp":"r3_bin","x":19.5,"y":10,"w":9,"h":12},
  {"sp":"r3_pdesk","x":4.5,"y":8,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":6.5,"y":8,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":8.5,"y":8,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":13.5,"y":8,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":15.5,"y":8,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":17.5,"y":8,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":4.5,"y":10,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":6.5,"y":10,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":8.5,"y":10,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":13.5,"y":10,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":15.5,"y":10,"w":20,"h":23.5,"dz":-12},
  {"sp":"r3_pdesk","x":17.5,"y":10,"w":20,"h":23.5,"dz":-12}],
 "hill":[
  {"sp":"hl_signR","x":26.5,"y":11,"w":18.5,"h":24},
  {"sp":"hl_signL","x":2.5,"y":12,"w":18.5,"h":24},
  {"sp":"hl_bench","x":18,"y":7.95,"w":30.5,"h":15},
  {"sp":"hl_blanket","x":14.5,"y":7.2,"w":24.5,"h":16,"z":-999}],
 "fields":[
  {"sp":"fa_tractorS","x":26.5,"y":8.95,"w":44.5,"h":34},
  {"sp":"fa_cart","x":18.4,"y":8.9,"w":48,"h":28},
  {"sp":"fa_pickupF","x":14.5,"y":6.95,"w":40,"h":40.5},
  {"sp":"fa_truckS","x":30.4,"y":16.95,"w":83,"h":42.5},
  {"sp":"fa_trailer","x":38.7,"y":9.95,"w":69,"h":38},
  {"sp":"fa_stork5","x":27.3,"y":1.55,"w":15.5,"h":19},
  {"sp":"hl_signR","x":3.5,"y":16,"w":18.5,"h":24},
  {"sp":"hl_signL","x":12.5,"y":15,"w":18.5,"h":24}],
 "quarter":[
  {"sp":"hl_signR","x":2.5,"y":11,"w":18.5,"h":24},
  {"sp":"hl_signL","x":21.5,"y":10,"w":18.5,"h":24}]
};
const FURN_SHEETS=['r3_','h3_','hq_','hl_','fa_','sh_'];
function furnExtra(o){const e={sp:o.sp,x:o.x*16,y:o.y*16,w:o.w,h:o.h};if(o.z!=null)e.z=o.z;else if(o.dz!=null)e.z=e.y+o.dz;return e}
/* a map listed above takes its pieces from here; other objects (signs, awnings, doors) stay */
function furnApply(m){const L=m&&FURN[m.id];if(!L||m._furnOf===m.extra)return;
 m.extra=(m.extra||[]).filter(o=>!FURN_SHEETS.some(p=>String(o.sp).startsWith(p))).concat(L.map(furnExtra));m._furnOf=m.extra;m.objs=null;m.pre=null;
 if(m.id==='home'){const b=L.find(o=>o.sp==='h3_bed1');if(b){H3BED.x=b.x*16;H3BED.base=b.y*16;LYING_Y=H3BED.base+.5}}
 if(m.id==='school'){const b=L.find(o=>o.sp==='r3_whiteboard');if(b){SCH.bx=b.x*16;SCH.by=b.y*16-b.h*18.4/38.5;SCH.bw=b.w*.875}}}
{const _po=paintedObjs;paintedObjs=function(m){furnApply(m);return _po(m)}}
