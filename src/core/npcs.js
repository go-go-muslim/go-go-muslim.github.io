/* src/core/npcs.js
   NPC system: N(), refreshNpcs(), npcAt().
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- NPCs ---------- */
let NPCDEFS=[],npcs=[];
function refreshNpcs(keep){const old={};if(keep)for(const n of npcs)old[n.id]=n;npcs=[];for(const d of NPCDEFS){const a=d.at();if(!a||a[0]!==G.map)continue;const o=old[d.id];if(o&&o.hx===a[1]&&o.hy===a[2]){npcs.push(o);continue}npcs.push({id:d.id,def:d,x:a[1],y:a[2],hx:a[1],hy:a[2],fx:a[1],fy:a[2],dir:a[3]||'down',hd:a[3]||'down',t:1,moving:false,wt:2+R()*4})}}
const npcAt=(x,y)=>npcs.find(n=>n.x===x&&n.y===y);
function tileAt(x,y){const m=MAPS[G.map];if(x<0||y<0||x>=m.w||y>=m.h)return m.out;return m.t[y][x]}
function isFree(x,y,forPlayer){const t=tileAt(x,y);if(!WALK.has(t))return false;if(npcAt(x,y))return false;if(!forPlayer&&x===G.x&&y===G.y)return false;return true}
async function walkNpc(id,path,ms=300){const n=npcs.find(n=>n.id===id);if(!n)return;n.spd=ms-10;for(const ch of path){const d={u:'up',d:'down',l:'left',r:'right'}[ch];n.dir=d;const [dx,dy]=DIRS[d];n.fx=n.x;n.fy=n.y;n.x+=dx;n.y+=dy;n.t=0;n.moving=true;await sleep(ms)}n.spd=0}
function faceNpc(id,dir){const n=npcs.find(n=>n.id===id);if(n)n.dir=dir}
