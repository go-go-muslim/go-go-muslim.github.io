/* src/features/iman-sins.js
   Sins weigh differently: Iman losses by severity.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   v10 — the Imam's lessons, Grandpa's battle at the darih, village fixes
   ===================================================================== */
/* ---------- sins weigh differently (Iman) ---------- */
const SIN={
 /* major sins */
 [`"Uff... I'm busy, later!"`]:[6,`disobeying your parents`],[`"Mama, it's expensive... maybe later."`]:[6,`disobeying your parents`],
 [`Bow — everyone else does.`]:[8,`bowing to other than Allah`],[`Great — hold it tight!`]:[6,`trusting an amulet`],[`Let's buy more of them tomorrow.`]:[6,`trusting an amulet`],
 [`Say it was Omar who kicked it.`]:[6,`lying`],[`"A strange cat did it."`]:[6,`lying`],[`"I don't know, it wasn't me."`]:[3,`lying`],
 [`Take a tiny sip — nobody will know.`]:[6,`breaking the fast on purpose`],[`Yes, and it's fun to torture it first.`]:[6,`cruelty to an animal`],
 [`Throw a stone to chase it away.`]:[5,`cruelty to an animal`],[`Swearing by your mother is fine if you're honest.`]:[4,`swearing by other than Allah`],[`Swear by whatever you love most.`]:[4,`swearing by other than Allah`],
 /* medium */
 [`Grab a stick and beat Tariq.`]:[4,`going too far`],[`In front of everyone: "Don't forget who helped you!"`]:[4,`showing off your charity`],[`A sick or very old one.`]:[3,`giving the worst for zakat`],
 [`Pretend not to see — it's not my problem.`]:[3,`abandoning the oppressed`],[`"Yes, keep your distance from them."`]:[3,`neglecting parents' rights`],[`Run away and hide.`]:[3,`running from the truth`],
 [`Shout back: "At least I'm not a clown like you!"`]:[3,`anger and insults`],[`Laugh at him in front of everyone.`]:[3,`mockery`],[`Tell the whole market that he is a sinner.`]:[3,`exposing people's faults`],
 [`"That's stupid. Stop talking nonsense!"`]:[2,`harsh words`],[`"Ha! You looked like a pecking chicken!"`]:[2,`mockery`],[`Laugh: "Your fast is ruined, haha!"`]:[2,`mockery`],
 [`"No way. I'll remember this forever."`]:[2,`a grudge`],[`Shout at the man.`]:[2,`harsh words`],[`Chat quietly with Karim`]:[2,`talking during the khutba`],[`Play a game`]:[2,`playing during the khutba`],
 /* minor */
 [`Just walk in — Adam's my friend.`]:[1,`entering without permission`],[`No — it's only for Muslims.`]:[1,`forgetting the neighbour's right`],[`Walk around it`]:[1,`leaving a good deed undone`],
 [`"Don't be sad, it's not a big deal."`]:[1,`careless words`],[`"He's in a better place, stop crying."`]:[1,`careless words`],[`I don't feel like smiling.`]:[1,`a cold heart`],
 [`Say nothing — not my business.`]:[1,`leaving a good deed undone`],[`Ignore it.`]:[1,`leaving a good deed undone`]};
{const _ask=ask;ask=async(q,opts,n)=>{const i=await _ask(q,opts,n);const s=SIN[opts[i]];if(s)imanAdd(-s[0],s[1]);return i}}
{const _ia=imanAdd;imanAdd=(n,why)=>{if(n<=-5&&why){if(G.iman==null)G.iman=50;const o=G.iman;G.iman=Math.max(0,Math.min(100,G.iman+n));if(G.iman===o)return;
  toast(RAW('▼ '+tr('Iman')+' '+n+' · '+tr(why)+' — '+tr(`a major sin`)),2200);return}return _ia(n,why)}}
