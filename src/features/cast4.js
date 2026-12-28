/* src/features/cast4.js
   The last old-style figures (look numbers of story/looks.js still drawn from cast.png) now use the creator's new
   sheets: the village children (kids1/kids2 sheets, tools/cut-cast2.py) and, for grown-ups, a villager of the same
   age and gender from the new sheets (recoloured copies for the crowds). Story characters keep their own figure.
   Kept as they are until their sheets exist: 8 and 10 (Hajj pilgrims and guide), 17 (white Hajj clothes),
   19 and 53 (women without hijab), 58 (patient).
   (All files share one scope and load in the order of src/manifest.json.) */
Object.assign(C2LOOK,{
 /* children */
 24:'kidHijab',   /* Maryam */            32:'kidCurly',   /* Zayd, the little one Tariq bullies */
 33:'kidSpiky',   /* Omar and his ball */ 34:'kidKufi',    /* Youssef */
 35:'kidPigtails',/* Lina */              36:'kidApron',   37:'kidMint',  /* Sara */  38:'kidScarf',
 3:'anas',        160:'kidCap',            /* Tariq, the bully */
 5:'p4n8',        7:'p4n10',               /* Yassine and Ilyas, in the crowds too */
 /* grown-ups: men */
 9:'butcher',  11:'carpet',  12:'adamdad2',  45:'carpet3',  46:'adamdad3',  47:'carpet',  48:'carpet2',  49:'adamdad2',  50:'adamdad3',
 26:'spice',   30:'oldBeanie',  31:'spice3',  39:'p4n9' /* Ammi Hassan */,  44:'p4n0',  55:'docm',  57:'param',
 /* grown-ups: women */
 13:'p4n3' /* Ms. Salma */,  14:'msemen2',  16:'vegf2',  18:'msemen' /* Maryam grown up */,  20:'bread',  21:'bread',
 22:'mom',  23:'nursef',  25:'vegf',  51:'vegf2',  52:'msemen',  54:'fatima2',  56:'nursef',  59:'msemen2',
 28:'dad'});
LK.tariq={f:160};{const d=NPCDEFS.find(n=>n.id==='tariq');if(d)d.look=LK.tariq}
