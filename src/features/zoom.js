/* src/features/zoom.js
   The "Game view" setting (Settings): six levels from very wide (0.6) to very close (1.6), Normal = 1. render()
   draws the world with the zoom; full-screen light overlays (day and night tint, dusk in the forest, night sky) were
   written for a 160 × 144 screen, so while the world is zoomed out they are stretched to the whole view.
   (All files share one scope and load in the order of src/manifest.json.) */
let ZFILL=null;
{const fr=g.fillRect.bind(g);g.fillRect=function(x,y,w,h){if(ZFILL&&x<=0&&y<=0&&w>=160&&h>=144)return fr(x,y,Math.max(w,ZFILL[0]-x),Math.max(h,ZFILL[1]-y));return fr(x,y,w,h)}}
