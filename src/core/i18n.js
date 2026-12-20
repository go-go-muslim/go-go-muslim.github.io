/* src/core/i18n.js
   Languages: tr(), fmt(), RAW(), the I18N dictionaries (filled from locales/*.json).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- LANGUAGE ---------- */
const I18N={fr:{},ar:{}};
function guessLang(){try{const l=(navigator.language||'en').slice(0,2);return l==='fr'||l==='ar'?l:'en'}catch(e){return 'en'}}
if(!S.lang)S.lang=guessLang();
let LANG=S.lang;const MISS=new Set();
const RAW=s=>'\u2063'+s;
function tr(s){if(s==null)return s;if(typeof s==='string'&&s.charCodeAt(0)===0x2063)return s.slice(1);if(LANG==='en')return s;s=String(s);const D=I18N[LANG];if(!D)return s;let v=D[s];if(v!=null)return v;const nums=[];const k=s.replace(/\d+(?:[.,]\d+)*/g,m=>{nums.push(m);return '#'});v=D[k];if(v!=null){let i=0;return v.replace(/#/g,()=>nums[i]!==undefined?nums[i++]:'#')}MISS.add(s);return s}
function fmt(key,vars){let s=tr(key);for(const k in vars)s=s.split('{'+k+'}').join(String(vars[k]));return s}
const LNAME={en:'English',fr:'Français',ar:'العربية'};
function setLang(l){LANG=S.lang=l;store(SET_KEY,S);applyLang()}
function applyLang(){document.documentElement.lang=LANG;$('#scr').classList.toggle('rtl',LANG==='ar');if(typeof renderStatic==='function')renderStatic()}
const F=()=>G.f;
const has=id=>G.cards.includes(id), knows=id=>G.names.includes(id);
const maxNur=()=>40+G.lvl*8;
let busy=0,menuOpen=false,onTitle=true,pendingAdhan=null;
const P={moving:false,t:1,fx:0,fy:0,par:0};
