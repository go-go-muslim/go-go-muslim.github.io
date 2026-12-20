/* src/story/helpers.js
   Story helpers.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- HELPERS ---------- */
const kid=()=>!G.adult;
function ch1Ready(){return G.f.stars&&G.f.creator&&G.f.dream&&CH1N.every(knows)}
