/* src/core/utils.js
   Small shared helpers: DOM, random, sleep, directions, canvas helpers.
   (All files share one scope and load in the order of src/manifest.json.) */
'use strict';
const $=s=>document.querySelector(s);
const cv=$('#cv'), g=cv.getContext('2d');
g.imageSmoothingEnabled=false;
const R=Math.random, rint=(a,b)=>a+Math.floor(R()*(b-a+1)), pick=a=>a[Math.floor(R()*a.length)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const OPP={up:'down',down:'up',left:'right',right:'left'};
function mkc(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function shade(h,a){const n=parseInt(h.slice(1),16);const f=x=>clamp(Math.round(x*(1+a)),0,255);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')}
