/* src/features/iman.js
   The Iman meter: imanAdd(), levels.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   GUARDING TAWHID — a growing storyline + the IMAN meter
   Chapter 1: 1 merchant's oaths (Hamza repeats Grandpa)  2 the forest picnic: friends' amulets (Hamza speaks)
   3 the darih: calling Allah directly  4 sacrifice for other than Allah  5 Grandpa vs the jar keeper (Hamza watches & helps)
   Chapter 3: 6 ruqyah battle with the sorcerer (Hamza alone)
   ===================================================================== */
/* ---------- IMAN ---------- */
function imanAdd(n,why){if(G.iman==null)G.iman=50;const o=G.iman;G.iman=Math.max(0,Math.min(100,G.iman+n));if(G.iman===o)return;
 toast(RAW((n>0?'▲ ':'▼ ')+tr('Iman')+' '+(n>0?'+':'')+n+(why?' · '+tr(why):'')),1800)}
function imanLevel(){const v=G.iman==null?50:G.iman;return v<25?`Weak`:v<50?`Low`:v<75?`Growing`:`Strong`}
{const _gc=giveCard;giveCard=async id=>{const had=has(id);await _gc(id);if(!had)imanAdd(2,`a new branch of faith`)}}
