/* src/world/people-layout.js — where characters stand, written by the map editor (editor.html → People).
   Each key is "id@map:x,y": the character and the square the story puts them on; the value moves that spot
   to x, y (squares), facing dir, and sit:1 / sit:0 makes them sit or stand there (left out: as the story says).
   The story still decides WHEN someone is there; this only changes WHERE.
   (All files share one scope and load in the order of src/manifest.json.) */
const PEOPLE={
 "grandpa@home:4,6":{"x":2,"y":4,"sit":1},
 "mom@home:7,6":{"x":5,"y":6},
 "dad@home:7,8":{"x":6,"y":8},
 "dad@souk:10,20":{"x":16,"y":14},
 "st_paraF@souk:25,14":{"x":21,"y":23,"dir":"up"},
 "seller_veg2@souk:15,20":{"x":14,"y":18,"dir":"down"},
 "seller_cart@souk:24,19":{"x":26,"y":14},
 "stuE@quarter:4,11":{"x":21,"y":14},
 "karim@quarter:7,11":{"x":28,"y":15},
 "stuF@quarter:8,11":{"x":23,"y":13},
 "karim@quarter:10,11":{"x":24,"y":15},
 "stuC@quarter:13,10":{"x":8,"y":13},
 "stuA@quarter:6,8":{"x":21,"y":16},
 "stuG@quarter:16,10":{"x":30,"y":14},
 "stuH@quarter:19,11":{"x":31,"y":16},
 "stuB@quarter:12,8":{"x":29,"y":17},
 "adam@quarter:17,9":{"x":15,"y":9},
 "dad@village:23,17":{"x":29,"y":21},
 "driss@village:24,19":{"x":23,"y":17},
 "scopeW@westcape:7,10":{"x":7,"y":10,"dir":"left"}
};
let PEOPLE_OFF=false;
function peopleSpot(d,a){return !PEOPLE_OFF&&a&&PEOPLE[d.id+'@'+a[0]+':'+a[1]+','+a[2]]}
function peopleApply(){for(const d of NPCDEFS){
 if(d._plAt!==d.at){const at0=d.at;d._plIn=at0;d.at=function(){const a=at0.apply(this,arguments),o=peopleSpot(d,a);if(!o)return a;const r=a.slice();r[1]=o.x;r[2]=o.y;if(o.dir)r[3]=o.dir;return r};d._plAt=d.at}
 if(d._plSitW!==d.sit){const s0=d.sit;d.sit=function(){const o=d._plIn&&peopleSpot(d,d._plIn());if(o&&o.sit!=null)return o.sit?(o.dir||'down'):0;return typeof s0==='function'?s0.apply(this,arguments):s0};d._plSitW=d.sit}}}
peopleApply();
{const _rn=refreshNpcs;refreshNpcs=function(){peopleApply();return _rn.apply(this,arguments)}}
