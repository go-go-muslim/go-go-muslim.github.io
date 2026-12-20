/* src/core/game-loop.js
   The main frame loop (update + render).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- RENDER ---------- */
let last=performance.now(),clock=0;
function frame(now){const dt=Math.min(50,now-last);last=now;clock+=dt;update(dt);render();requestAnimationFrame(frame)}
