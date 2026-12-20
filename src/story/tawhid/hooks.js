/* src/story/tawhid/hooks.js
   Hooks into the rest of the game (hints, mushaf, reader).
   (All files share one scope and load in the order of src/manifest.json.) */
/* ---------- hooks into the existing game ---------- */
{const d=NPCDEFS.find(n=>n.id==='grandpa');const t0=d.talk,b0=d.bang;d.talk=async()=>{if(G.map==='home'&&T3ok()&&!G.f.t3s)return grandpaInvite();return t0()};d.bang=()=>(G.map==='home'&&T3ok()&&!G.f.t3s)||(b0?b0():false)}
{const _sq=sideQuests;sideQuests=()=>{const s=_sq();const h=tawhidHint();if(h)s.unshift(h);return s}}
function tawhidHint(){if(T1ok())return`At the market, Si Brahim swears by everything when he sells. Remember Grandpa's words...`;
 if(T2ok())return G.f.t2s?`Your friends are waiting for the picnic in the cedar forest — take the path west of Lookout Hill.`:`Your cousin Mehdi is visiting! He is waiting at home.`;
 if(has('tamima')&&!has('dua')&&G.day<=(G.f.t2day||0))return`Sleep well after the forest adventure. Tomorrow Grandpa wants to take you somewhere.`;
 if(T3ok())return G.f.t3s?`Grandpa is waiting at the shrine of Sidi Lahcen, east of the Fields Road.`:`Grandpa wants to take you somewhere. Talk to him at home.`;
 if(has('nasiha')&&!has('ruqya'))return G.ch>=3?`People whisper about a "fqih" selling talismans in the cedar forest...`:null;
 return null}
TILE_TALK.M=async()=>{const k='qd'+G.day;if(G.f[k]){await say(`You have already read today. The best deeds are the regular ones, even if small.`);return}
 const S=[[`سورة الإخلاص`,`قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ`,`Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, and nothing is comparable to Him.`],
  [`سورة العصر`,`وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ`,`By time! Mankind is surely in loss — except those who believe, do good, and urge one another to truth and to patience.`],
  [`سورة الكوثر`,`إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ`,`We have given you abundant good. So pray to your Lord and sacrifice for Him. Surely your enemy is the one cut off.`],
  [`سورة الفلق`,`قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ`,`Say: I seek refuge in the Lord of daybreak, from the evil of what He created, from the evil of the night when it darkens, from the evil of those who blow on knots, and from the evil of an envier when he envies.`]][(G.day||1)%4];
 await say(`Hamza opens his mushaf and reads slowly...`);await say(RAW(S[0]+'\n'+S[1]));if(LANG!=='ar')await say(S[2]);
 G.f[k]=1;G.f.quranDay=G.day;imanAdd(2,`reading the Qur'an`)};
{const m=MAPS.bedroom;set(m,5,3,'M');set(m,6,3,'M')}
{const d=NPCDEFS.find(n=>n.id==='reader');const t0=d.talk;d.talk=async()=>{await t0();const k='qr'+G.day;if(G.f[k])return;
 const a=await ask(`Read Qur'an with Old Hajj Abdallah?`,[`Yes, teach me a surah`,`Not now`]);if(a)return;
 await say(`Sit, my son. Repeat after me: "Qul huwa Llahu ahad..." Al-Ikhlas is worth a third of the Qur'an. (Bukhari 5015)`,`Old Hajj Abdallah`);
 G.f[k]=1;G.f.quranDay=G.day;imanAdd(2,`reading the Qur'an`)}}
