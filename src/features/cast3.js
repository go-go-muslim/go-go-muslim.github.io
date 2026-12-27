/* src/features/cast3.js
   The creator's medical staff and merchants sheets (cut into cast2.png by tools/cut-cast2.py), and the
   end of the old-style figures for everyone who is not part of a story yet:
   - new looks: the doctors, nurses and paramedics, the butcher, Lalla Zineb, the spice seller, the bread
     seller, Ba Hmed the carpet seller and the msemen cook; the mosque crowd, the mourners and Old Hajj
     Abdallah wear the new figures (with a few robe colours for variety); Si Brahim the orange seller is
     Adam's father's figure in an orange tunic;
   - removed: the Sunday shoppers, the village walkers, the children playing by the fountain, the walking
     patients, Dr. Karimi, and the sellers who have no new figure (their stalls still talk).
   Story characters without a sheet yet keep their old figure until their sheet arrives.
   (All files share one scope and load in the order of src/manifest.json.) */
Object.assign(C2LOOK,{100:'docm',101:'docf',102:'nursef',103:'nursem',104:'param',105:'paraf',106:'butcher',107:'vegf',108:'spice',109:'bread',110:'carpet',111:'msemen',112:'spice2',113:'spice3',114:'carpet2',115:'nursem2',116:'brahim'});
{const look=(id,f)=>{const d=NPCDEFS.find(n=>n.id===id);if(d)Object.defineProperty(d,'look',{get:()=>({f}),set:()=>{},configurable:true})};
 for(const [id,f] of [['doctor',100],['nurse',102],['st_nurseT',102],['st_mnurse',103],['st_docF',101],['st_para',104],
  ['seller_meat',106],['seller_veg2',107],['seller_spice',108],['seller_bread',109],['seller_rugs',110],['seller_cart',111],['reader',113],['brahim',116]])look(id,f);
 const MEN=[108,112,110,113,103,114,115,100];
 for(let i=0;i<15;i++)look('crowd'+i,MEN[i%MEN.length]);
 for(let i=0;i<20;i++)look('mourner'+i,MEN[(i+3)%MEN.length]);
 for(const id of ['buyer0','buyer1','buyer2','buyer3','buyer4','buyer5','walkerA','walkerB','walkerC','kidPlayA','kidPlayB',
  'seller_fruit','seller_poultry','seller_veg','st_doc2','pat_gown','pat_woman','pat_boy']){const d=NPCDEFS.find(n=>n.id===id);if(d){d.at=()=>null;d.nv=1}}}
/* the female paramedic waits by the ambulance in the souk */
N('st_paraF',{look:{f:105},still:1,nv:1,at:()=>['souk',25,14,'right'],talk:async()=>say(pick([`The ambulance is ready day and night. Number 15 in Morocco!`,`In an emergency: stay calm, call for help, and don't move an injured person.`]),`Paramedic`)});
