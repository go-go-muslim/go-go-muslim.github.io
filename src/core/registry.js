/* src/core/registry.js
   Cards and Names registries (filled by the story files).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- CARDS & NAMES DATA (filled in story file) ---------- */
let CARDS={},CARD_ORDER=[],NAMES={},NAME_ORDER=[];
const TYPES={Nur:'#d9a514',Ilm:'#3f78d6',Rahma:'#d9507e',Sabr:'#23947a',Karam:'#e0762a',Sidq:'#7a5ac8',Himma:'#d1453a',Tawadu:'#6a8a3a'};
function cardHTML(id,isNew){const c=CARDS[id],n=CARD_ORDER.indexOf(id)+1,col=TYPES[c.type];return `<div class="cd" style="background:linear-gradient(160deg,${shade(col,.25)},${col} 55%,${shade(col,-.35)})">${isNew?'<div class="new">'+esc(tr('NEW CARD!'))+'</div>':''}<div class="no">#${String(n).padStart(2,'0')}</div><div class="tp">${esc(tr(c.type==='Tawadu'?"Tawadu'":c.type))} · ${c.pw}</div><div class="big">${c.ar}</div><div class="en">${esc(tr(c.n))}</div><div class="ds">${esc(tr(c.d))}</div><div class="src">${esc(tr(c.src))}</div></div>`}
async function showCard(id,isNew){const el=$('#card');el.innerHTML=cardHTML(id,isNew);el.hidden=false;await waitAB();el.hidden=true}
async function giveCard(id){if(has(id))return;G.cards.push(id);sfx('card');hideDlg();await showCard(id,true);await say(fmt('Hamza added "{c}" to the Iman Album! ({n}/{t})',{c:tr(CARDS[id].n),n:G.cards.length,t:CARD_ORDER.length}));saveGame()}
async function giveName(id){if(knows(id))return;G.names.push(id);const n=NAMES[id];sfx('heal');await say(fmt('✦ Hamza discovered a Name of Allah: {t} ({ar}) — {m}. {d}',{t:LANG==='ar'?n.ar:n.t,ar:LANG==='ar'?n.t:n.ar,m:tr(n.m),d:tr(n.d)}));saveGame()}
