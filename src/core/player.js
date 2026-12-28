/* src/core/player.js
   Player movement, doors, warps, interaction.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- PLAYER ---------- */
function playerLook(){if(G.adult)return{f:8,side:'w'};return{f:0,side:'k'}}
function getUp(x=4,y=4,dir='down'){P.bed=0;G.x=x;G.y=y;G.dir=dir;P.fx=x;P.fy=y;P.t=1;P.moving=false;sfx('bump');puff(x*16+8,y*16+12,5,['#ffffff','#efe4c8'],.04,0,380)}
async function walkMe(path,ms=300){for(const ch of path){const d={u:'up',d:'down',l:'left',r:'right'}[ch];G.dir=d;const [dx,dy]=DIRS[d];startStep(G.x+dx,G.y+dy);await sleep(ms)}}
function tryStep(d){if(P.bed){if(!busy)getUp();return}G.dir=d;const [dx,dy]=DIRS[d],nx=G.x+dx,ny=G.y+dy;if(!isFree(nx,ny,true)){const m=MAPS[G.map],w=DOORS.has(tileAt(nx,ny))&&m.warps.find(w=>w.x===nx&&w.y===ny);
 if(w&&!npcAt(nx,ny)){run(async()=>{if(w.cond&&COND[w.cond]){const ok=await COND[w.cond]();if(!ok)return}await go(w.to,w.tx,w.ty,w.dir)});return}if(!P.bumpT||performance.now()-P.bumpT>300){sfx('bump');P.bumpT=performance.now()}return}startStep(nx,ny)}
/* start walking to the next square (a diagonal one is longer, so it takes longer); P.par alternates the feet */
function startStep(nx,ny){P.fx=G.x;P.fy=G.y;P.len=nx!==G.x&&ny!==G.y?1.41:1;G.x=nx;G.y=ny;P.t=0;P.moving=true;P.par^=1}
function onStep(){G.steps++;const m=MAPS[G.map];const w=m.warps.find(w=>w.x===G.x&&w.y===G.y);if(w){const dx=Math.sign(P.fx-G.x),dy=Math.sign(P.fy-G.y);run(async()=>{if(w.cond&&COND[w.cond]){const ok=await COND[w.cond]();if(!ok){G.x+=dx;G.y+=dy;return}}await go(w.to,w.tx,w.ty,w.dir)});return}
 if(m.onStep){const r=m.onStep(G.x,G.y);if(r)return}
 if(tileAt(G.x,G.y)===',')puff(G.x*16+8,G.y*16+12,4,['#3f9a46','#8fe06b','#2e7d3a'],.05,.0004,420);
 if(m.enc&&tileAt(G.x,G.y)===','&&G.cards.length&&R()<.1)run(()=>wildBattle())}
const COND={};
function interact(){const [dx,dy]=DIRS[G.dir],tx=G.x+dx,ty=G.y+dy;const n=npcAt(tx,ty);if(n&&n.def.talk){if(n.def.look)n.dir=OPP[G.dir];run(()=>n.def.talk(n));return}const t=tileAt(tx,ty),m=MAPS[G.map],sg=m.signs[tx+','+ty];if(sg){run(()=>say(sg));return}const h=TILE_TALK[t];if(h)run(()=>h(tx,ty))}
let TILE_TALK={};
