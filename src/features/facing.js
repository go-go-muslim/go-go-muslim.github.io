/* src/features/facing.js
   People face Hamza while he talks to them: the person he speaks to turns towards him and stays turned
   for the whole conversation, even when a scene refreshes the people on the map; seated people turn on
   their seat too; Abololy stops his workout to face him.
   The props drawn in code (the kitchen broom and bin, the village bin and flower pots) are gone; their
   chores still work from the same spots. (All files share one scope and load in the order of src/manifest.json.) */
let TALK_ID=null;
function faceHamza(n){if(!n)return;const d=n.x<G.x?'right':n.x>G.x?'left':n.y<G.y?'down':'up';n.dir=d;n.talkSit=d}
{const _in=interact;interact=function(){const [dx,dy]=DIRS[G.dir],n=npcAt(G.x+dx,G.y+dy);if(n&&n.def.talk){TALK_ID=n.id;faceHamza(n)}return _in.apply(this,arguments)}}
{const _rn=refreshNpcs;refreshNpcs=function(){const r=_rn.apply(this,arguments);if(TALK_ID&&busy)faceHamza(npcs.find(n=>n.id===TALK_ID));return r}}
setInterval(()=>{if(TALK_ID&&!busy){const n=npcs.find(n=>n.id===TALK_ID);if(n)n.talkSit=null;TALK_ID=null}},250);
{const _ab=aboDraw;aboDraw=function(x,y){if(TALK_ID==='qassim'&&busy&&G.map!=='mosque'){const n=npcs.find(n=>n.id==='qassim'),d=n&&n.dir;
  const c=d==='up'?C2.abololy3:d==='right'?C2.abololy6:d==='left'?C2.abololyL6:C2.abololy0;if(c){const w=c.width/2,h=c.height/2;g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+8,y+15,8,2.2,0,0,7);g.fill();g.drawImage(c,x+8-w/2,y+15.6-h,w,h);return}}
 return _ab(x,y)}}
for(const id of ['kBroom','kBin','vBin','vPots']){const d=NPCDEFS.find(n=>n.id===id);if(d)d.draw=()=>{}}
