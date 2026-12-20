/* src/features/imam-lessons/daily-lessons.js
   The Imam's daily lessons between the prayers.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   THE IMAM'S LESSONS BETWEEN THE PRAYERS (one a day)
   ===================================================================== */
const DARS=[
 {t:`What is Tawhid?`,
  s:[`Tawhid means singling out Allah with everything that belongs to Him alone. Allah says: "I did not create jinn and mankind except to worship Me." (51:56)`,
   `Scholars explain it in three parts. First, Tawhid of LORDSHIP (rububiyya): Allah alone creates, provides and runs every affair. "Allah is the Creator of all things." (39:62)`,
   `Second, Tawhid of WORSHIP (uluhiyya): every act of worship is for Allah alone. "You alone we worship, and You alone we ask for help." (1:5)`,
   `Third, Tawhid of the NAMES AND ATTRIBUTES: we affirm what Allah affirmed for Himself, without likening Him to His creation. "There is nothing like Him, and He is the All-Hearing, the All-Seeing." (42:11)`],
  q:[[`Which part means giving ALL worship to Allah alone?`,[`Tawhid of Lordship`,`Tawhid of Worship`,`Tawhid of the Names`],1,`Yes — and it is the heart of the message of every prophet.`],
   [`"There is nothing like Him, and He is the All-Hearing, the All-Seeing." Which part does this verse teach?`,[`The Names and Attributes`,`Lordship`,`Fasting`],0],
   [`Why did Allah create jinn and mankind?`,[`To build big cities`,`To worship Him alone`,`To be rich`],1,`"I did not create jinn and mankind except to worship Me." (51:56)`]]},
 {t:`The three foundations`,
  s:[`Every Muslim must know three foundations, with their proofs: knowing his Lord, knowing his religion, and knowing his Prophet ﷺ.`,
   `These are the three questions of the grave: "Who is your Lord? What is your religion? Who is your Prophet?" (Abu Dawud 4753)`,
   `Your Lord is Allah, who raised you with His blessings: "All praise is for Allah, Lord of the worlds." (1:2) He is the One you worship, with no other.`,
   `Your religion is Islam: submitting to Allah with tawhid, obeying Him, and staying free of shirk. It has three levels: Islam, Iman and Ihsan, as in the hadith of Jibril. (Muslim 8)`,
   `Your Prophet is Muhammad ﷺ, son of 'Abdullah, son of 'Abd al-Muttalib, of Quraysh, from Makkah. He lived sixty-three years, and Allah sent him to all mankind.`],
  q:[[`What are the three questions of the grave?`,[`Your name, your city, your job`,`Your Lord, your religion, your Prophet`,`Your age, your school, your friends`],1],
   [`What are the three levels of the religion in the hadith of Jibril?`,[`Islam, Iman, Ihsan`,`Wudu, salat, sawm`,`Morning, noon, night`],0],
   [`How many years did the Prophet ﷺ live?`,[`40`,`63`,`100`],1,`Sixty-three years. Revelation came to him at forty.`]]},
 {t:`The four rules (1)`,
  s:[`Today, a precious little letter: "The Four Rules" (al-Qawa'id al-Arba'), written by Shaykh Muhammad ibn 'Abd al-Wahhab to tell tawhid apart from shirk.`,
   `RULE ONE: the disbelievers whom the Prophet ﷺ fought believed that Allah is the Creator, the Provider and the Disposer of all affairs — and that did not make them Muslims. "Say: who provides for you from the sky and the earth?... They will say: Allah." (10:31)`,
   `RULE TWO: they said, "We only call on them to bring us closer to Allah, and for their intercession." "We only worship them so that they bring us nearer to Allah." (39:3) "These are our intercessors with Allah." (10:18)`,
   `Intercession is of two kinds. The REJECTED kind: asking it from other than Allah, in what only Allah can do. The TRUE kind: asked from Allah, by His permission, for those He is pleased with. "Who could intercede with Him except by His permission?" (2:255)`],
  q:[[`Did believing that Allah is the Creator make the idol-worshippers of Makkah Muslims?`,[`Yes, that was enough.`,`No — they also had to give all worship to Allah alone.`],1,`Exactly — that is the first rule.`],
   [`Why did they call upon idols and saints?`,[`They thought the idols created the world.`,`To seek closeness and intercession with Allah through them. (39:3)`,`For fun.`],1],
   [`So from whom do we ask for intercession?`,[`From Allah: "O Allah, let Your Prophet intercede for me."`,`From the man who guards the darih.`,`From the candle seller.`],0,`Yes: all intercession belongs to Allah. (39:44)`]]},
 {t:`The four rules (2)`,
  s:[`RULE THREE: the Prophet ﷺ came to people who worshipped different things — some angels, some prophets and righteous men, some trees and stones, some the sun and the moon — and he treated them all the same, without distinction. (8:39)`,
   `Allah says: "Do not prostrate to the sun or the moon, but prostrate to Allah who created them." (41:37) And He did not let anyone take even the angels or the prophets as lords. (3:80)`,
   `RULE FOUR: the shaykh wrote that the shirk of later times can be heavier than that of the first idol-worshippers: they were sincere to Allah in danger, and fell into shirk only in ease. "When they board a ship, they call on Allah, sincere to Him in religion." (29:65)`,
   `But some people later call on others even in danger, at sea, in sickness, in fear. Remember, Hamza: we learn these rules to protect OUR hearts first — and we call others with wisdom and gentleness, as your grandfather did.`],
  q:[[`Is calling on a righteous saint a smaller matter than calling on a stone?`,[`Yes, because the saint was a good man.`,`No — calling on any created being in what only Allah can do is shirk, whether a stone, a saint or an angel.`],1,`Right — that is the third rule.`],
   [`In the storm at sea, whom did even the first idol-worshippers call?`,[`Their idols`,`Allah alone, sincerely (29:65)`,`The sea`],1],
   [`How should we talk to people who fall into these mistakes?`,[`With wisdom and kindness, using proofs (16:125)`,`By shouting and insulting them`,`We should never talk to them`],0]]},
 {t:`What is worship?`,
  s:[`Ibn Taymiyya explained: worship ('ibada) is a name for everything Allah loves and is pleased with — words and deeds, hidden and visible.`,
   `So du'a is worship. The Prophet ﷺ said: "Du'a is worship." (at-Tirmidhi 2969) Fear and hope of the unseen, trust (tawakkul), seeking help, seeking refuge, sacrifice and vows — all of these are worship.`,
   `"Say: my prayer, my sacrifice, my life and my death are for Allah, Lord of the worlds; He has no partner." (6:162-163)`,
   `And with a good intention, even ordinary things become worship: a smile for your brother is charity (at-Tirmidhi 1956), and helping your parents is among the most beloved deeds to Allah. (al-Bukhari 527)`],
  q:[[`Is du'a an act of worship?`,[`No, it is just talking.`,`Yes: "Du'a is worship." (at-Tirmidhi 2969)`],1],
   [`Can helping your parents or smiling at your brother be worship?`,[`Yes, when done for Allah.`,`No, worship is only salat.`],0],
   [`To whom do we sacrifice and make vows?`,[`To the saint of the village`,`To Allah alone (6:162)`,`To whoever is strongest`],1]]},
 {t:`Muhammadun rasulullah`,
  s:[`The second half of the Shahada: "Muhammadun rasulullah" — Muhammad ﷺ is the Messenger of Allah. What does it require of us?`,
   `To obey him in what he commanded, to believe him in what he told us, to avoid what he forbade and warned against, and to worship Allah only in the way he taught.`,
   `"Whatever the Messenger gives you, take it; and whatever he forbids you, leave it." (59:7) "Whoever obeys the Messenger has obeyed Allah." (4:80)`,
   `And he ﷺ said: "Whoever does a deed that is not in line with our matter, it is rejected." (Muslim 1718) So worship needs two things: sincerity for Allah, and following the Prophet ﷺ.`],
  q:[[`Which deed is accepted by Allah?`,[`Any deed, as long as I like it`,`A deed done sincerely for Allah AND following the Prophet ﷺ`,`A deed that many people do`],1],
   [`"Whatever the Messenger gives you, take it; and whatever he forbids you, leave it." Where is this verse?`,[`Surat al-Hashr (59:7)`,`Surat al-Fatiha`],0],
   [`How do we love the Prophet ﷺ truly?`,[`By following his Sunnah and sending salat upon him`,`By inventing new acts of worship for him`],0]]},
 {t:`Major and minor shirk`,
  s:[`MAJOR shirk is giving any worship to other than Allah — du'a, sacrifice, a vow. It takes a person out of Islam, and "Allah does not forgive that partners be associated with Him, but forgives what is less than that, for whom He wills." (4:48)`,
   `MINOR shirk does not take a person out of Islam, but it is very dangerous. The Prophet ﷺ said: "What I fear most for you is minor shirk." They asked what it was. He said: "Showing off." (Ahmad 23630)`,
   `Swearing by other than Allah is also minor shirk: "Whoever swears by other than Allah has committed shirk." (at-Tirmidhi 1535) — remember Si Brahim at the market!`,
   `The cure: pray and give in secret, check your intention, and say the du'a: "O Allah, I seek refuge in You from associating anything with You knowingly, and I ask Your forgiveness for what I do not know." (al-Adab al-Mufrad 716)`],
  q:[[`Praying beautifully only so that people praise you is...`,[`minor shirk: showing off (riya')`,`a good deed`,`major shirk`],0],
   [`Swearing "by my mother's life" is...`,[`fine if you're honest`,`minor shirk — swear only by Allah`],1],
   [`Asking a dead saint to cure your illness is...`,[`major shirk — du'a is worship, for Allah alone`,`allowed if you also believe in Allah`],0]]},
 {t:`Amulets, fortune-tellers and bad omens`,
  s:[`Three things that eat away at tawhid without people noticing. First: AMULETS. "Whoever hangs an amulet has committed shirk." (Ahmad 17422) And "whoever hangs something will be left to it." (at-Tirmidhi 2072)`,
   `Second: FORTUNE-TELLERS and horoscopes. "Whoever goes to a fortune-teller and asks him about something, his prayer is not accepted for forty nights." (Muslim 2230) Only Allah knows the unseen. (27:65)`,
   `Third: BAD OMENS (tiyara) — thinking a black cat, a bird or a number brings bad luck. "Tiyara is shirk." (Abu Dawud 3910)`,
   `If such a thought comes to you, say: "Allahumma la khayra illa khayruk, wa la tayra illa tayruk, wa la ilaha ghayruk" — O Allah, there is no good but Your good, no omen but Yours, and no god but You. (Ahmad 7045) Then continue, trusting Allah.`],
  q:[[`Your friend says: "Don't go out today — a crow cawed at our door!"`,[`He's right, let's stay home.`,`Tiyara is shirk — say the du'a and trust Allah.`],1],
   [`Who knows what will happen tomorrow?`,[`The fortune-teller in the market`,`The horoscope in the magazine`,`Allah alone (27:65)`],2],
   [`What protects us instead of amulets?`,[`Allah — with the Qur'an and the du'as of the Sunnah`,`A blue bead`,`A horseshoe on the door`],0]]}];
function darsOffer(){if(G.ch<2||G.ch>4)return false;if(G.ch===2&&!has('salat'))return false;const mt=mosqueTime();if(mt)return false;return !G.f['dars'+G.day]&&(G.f.darsN||0)<DARS.length}
async function darsTalk(){const L=DARS[G.f.darsN||0];if(!L||G.f['dars'+G.day])return false;
 await say(fmt(`Between the prayers, I give a short lesson. Today: "{t}".`,{t:tr(L.t)}),`Imam Yusuf`);
 const a=await ask(`Sit in the circle and listen?`,[`Yes, I'll sit and listen`,`Not now`]);if(a===1)return false;
 await lessonRun(L);G.f['dars'+G.day]=1;G.f.darsN=(G.f.darsN||0)+1;G.f.ilmDay=G.day;imanAdd(2,`a lesson at the mosque`);
 if(G.f.darsN===DARS.length)await say(`You have finished all my lessons on tawhid, Hamza. Keep reviewing your notebook — and teach your little sister.`,`Imam Yusuf`);
 return true}
{const _c1=ch1Ready;ch1Ready=()=>_c1()&&has('nasiha');
 const d=NPCDEFS.find(n=>n.id==='imam'),t0=d.talk,b0=d.bang;
 d.talk=async(n)=>{if(G.ch===1&&G.map==='mosque'){if(ch1Ready())return imamShahada();if(_c1()&&!has('nasiha')){await say(`MashaAllah, you have done well, Hamza. But your grandfather has something to show you first, at the darih of Sidi Lahcen. Go with him — then come back to me.`,`Imam Yusuf`);return}}
  if(G.map==='mosque'&&darsOffer()){const done=await darsTalk();if(done)return}return t0(n)};
 d.bang=()=>(b0?b0():false)||(G.map==='mosque'&&G.ch===1&&ch1Ready())||(G.map==='mosque'&&darsOffer())}
