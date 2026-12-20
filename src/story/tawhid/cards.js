/* src/story/tawhid/cards.js
   Cards of the Guarding-Tawhid arc.
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- new cards: branches of faith that protect tawhid ---------- */
Object.assign(CARDS,{
 qasam:{n:`Swearing only by Allah`,ar:`الحلف بالله وحده`,type:'Sidq',pw:50,d:`Whoever swears, let him swear by Allah or keep silent.`,src:`Sahih al-Bukhari 6646`},
 tamima:{n:`Protection from Allah alone`,ar:`الاستعاذة بالله لا بالتمائم`,type:'Nur',pw:60,d:`Amulets do not protect: seek refuge in Allah with His words.`,src:`Abu Dawud 3883 · Abu Dawud 5088`},
 dua:{n:`Calling on Allah directly`,ar:`الدعاء لله وحده`,type:'Nur',pw:70,d:`"I am near: I answer the call of the caller when he calls upon Me."`,src:`Qur'an 2:186 · 40:60`},
 nahr:{n:`Sacrifice for Allah alone`,ar:`الذبح لله وحده`,type:'Nur',pw:65,d:`My prayer, my sacrifice, my life and my death are for Allah, Lord of the worlds.`,src:`Qur'an 6:162-163 · Muslim 1978`},
 nasiha:{n:`Sincere advice with wisdom`,ar:`النصيحة بالحكمة`,type:'Ilm',pw:70,d:`Invite to the way of your Lord with wisdom and good instruction.`,src:`Qur'an 16:125 · Muslim 55`},
 ruqya:{n:`Shielded by the Qur'an`,ar:`التحصّن بالقرآن`,type:'Nur',pw:80,d:`Magicians never succeed: Allah exposes their falsehood.`,src:`Qur'an 10:81 · 20:69 · al-Bukhari 5017`}});
{const i=CARD_ORDER.indexOf('tawhid')+1;CARD_ORDER.splice(i,0,'qasam','tamima','dua','nahr','nasiha','ruqya')}
