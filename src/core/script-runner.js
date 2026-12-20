/* src/core/script-runner.js
   run(): plays a scripted scene while blocking player input.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- SCRIPT RUNNER ---------- */
async function run(fn){busy++;try{await fn()}catch(e){console.error(e)}finally{busy--;keyWait=null;typing=false;if(!busy){hideDlg();setCut(null);refreshNpcs(true);applyDyn();if(!onTitle)saveGame()}}}
function noWander(x,y){const m=MAPS[G.map];if(!m._nw){const s=new Set();for(const w of m.warps){s.add(w.x+','+w.y);for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]])if(DOORS.has(m.t[w.y][w.x]))s.add((w.x+dx)+','+(w.y+dy))}
 for(const k in MAPS)for(const w of MAPS[k].warps)if(w.to===G.map)s.add(w.tx+','+w.ty);m._nw=s}return m._nw.has(x+','+y)}
function loadMap(id,x,y,dir){if(id!=='bedroom')P.bed=0;G.day=G.day||1;if(G.iman==null)G.iman=50;G.seenMaps=G.seenMaps||{};G.seenMaps[id]=1;G.map=id;G.x=x;G.y=y;if(dir)G.dir=dir;P.moving=false;P.t=1;PARTS=[];refreshNpcs(false);applyDyn()}
async function go(id,x,y,dir){sfx('door');await fadeOut();loadMap(id,x,y,dir);hideDlg();await fadeIn();const m=MAPS[id];if(m.onEnter)await m.onEnter()}
async function heal(msg){G.nur=maxNur();sfx('heal');if(msg)await say(msg)}
