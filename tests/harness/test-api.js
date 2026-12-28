window.__T.trainPurity=trainPurity;window.__T.trainPrayer=trainPrayer;window.__T.mapPanel=mapPanel;window.__T.REGIONS=REGIONS;
window.__T.mathLesson=mathLesson;window.__T.readLesson=readLesson;window.__T.sciLesson=sciLesson;window.__T.MATH=MATH;window.__T.READS=READS;window.__T.SCI=SCI;window.__T.mathProblem=mathProblem;
window.__T.sleepNight=sleepNight;window.__T.jumuaKhutba=jumuaKhutba;window.__T.congregation=congregation;window.__T.SUBJ_N=SUBJ_N;
(()=>{const d=new Date();while(d.getDay()!==3)d.setDate(d.getDate()+1);d.setHours(10,30,0,0);window.__NOW=d.toISOString()})();
Object.assign(window.__T,{brahimTalk,mehdiTalk,grandpaInvite,grandpaShrineTalk,roosterTalk,hmadTalk,sahirTalk,TILE_TALK,readerTalk:NPCDEFS.find(n=>n.id==='reader').talk,imanAdd});
Object.assign(window.__T,{imamShahada,darsTalk,DARS,darihBattle,lessonRun,SHURUT,ch1Ready,CH1N,knows:(n)=>knows(n)});
Object.assign(window.__T,{scopeText,gnomonText,GPT,advanceBy,setClock,nightNeed,waitForNight,initClock,useScope});
Object.assign(window.__T,{drissCollapse,drissHelp,drissVisit,drissDeath,janazaDay,istisqaMorning,tvNews,kusufEvent,bikeToSchool,goToBed,teacherCalls,visitSick,sellerTalk,congregation,salatDone,SELLERS,PATIENTS,
 npcDef:id=>NPCDEFS.find(n=>n.id===id),sweep2:()=>{WDAYS.forEach(tr);Object.values(HLABEL).forEach(tr)}});
Object.assign(window.__T,{qassimTalk,qassimDream,qassimFajr,qasStep:async()=>{G.f.soukVisit=(G.f.soukVisit||0)+1;await qassimTalk()},
 qasSweep:async()=>{for(const id of ['qassim','gymrack','saad'])await NPCDEFS.find(n=>n.id===id).talk()}});
