/* src/core/state.js
   Game state G, settings S, saving and loading.
   (All files share one scope and load in the order of src/manifest.json.) */

/* ---------- STATE ---------- */
const SAVE_KEY='hamza-pillars-save-v1',SET_KEY='hamza-pillars-settings-v1';
function freshState(){return{map:'home',x:6,y:6,dir:'up',day:1,iman:50,f:{},cards:[],names:[],lvl:1,xp:0,nur:48,ch:0,adult:false,mistakes:0,steps:0,wins:0,bag:{dates:3,water:2,staff:0}}}
let G=freshState();
const S=Object.assign({city:'Tangier',lat:35.7595,lon:-5.834,method:'morocco',asr:'standard',pause:10,early:2,sound:true,adhan:true,tint:true,speed:'normal',daylen:60},load(SET_KEY)||{});if(!S.v10){if(S.city==='auto')S.city='Tangier';S.v10=1;if(!S.daylen)S.daylen=60}
function load(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function saveGame(){if(G&&G.preview)return;return store(SAVE_KEY,G)}
