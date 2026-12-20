/* src/lessons/school-math.js
   School: math units with generated problems.
   (All files share one scope and load in the order of src/manifest.json.) */
/* =====================================================================
   SCHOOL — math / reading / science days (one lesson per day)
   ===================================================================== */
const SUBJ=['math','read','sci'],SUBJ_N={math:`Mathematics`,read:`Reading and comprehension`,sci:`Science`};
function todaySubject(){return SUBJ[((G.day||1)-1)%3]}
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
function opts3(ans,wr,fmtv){const s=new Set([ans]);for(const w of wr){if(w>0&&w!==ans&&s.size<3)s.add(w)}let d=1;while(s.size<3){if(ans+d>0)s.add(ans+d);d=-d+(d>0?0:2)}
 const arr=shuffle([...s]);return{opts:arr.map(fmtv||String),i:arr.indexOf(ans)}}
const KIDN=['Lina','Sara','Youssef','Karim','Hamza'];
const hhmm=m=>{m=((m%1440)+1440)%1440;return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};
/* ---------- MATH: 11 units, each with an explanation, a classmate's mistake and a problem generator ---------- */
const MATH=[
 {t:`Addition with carrying`,b:`47 + 38`,ex:`Add the units first. If they make 10 or more, write the units and carry 1 to the tens.`,who:['stuC',`Youssef`,`47 + 38 = 75!`],fix:`Careful, Youssef: 7 + 8 = 15. Write 5 and carry 1. Then 4 + 3 + 1 = 8. So 47 + 38 = 85.`,
  gen:k=>{const a=ri(16+k*15,49+k*40),b=ri(15+k*10,48+k*30);return{q:`${a} + ${b} = ?`,a:a+b,w:[a+b-10,a+b+10,a+b+1]}}},
 {t:`Subtraction with borrowing`,b:`52 − 27`,ex:`If the top units digit is too small, borrow one ten: it becomes 10 more units.`,who:['stuB',`Sara`,`52 − 27 = 35!`],fix:`You took 2 away from 7, Sara — but we must take 7 away from 2. Borrow a ten: 12 − 7 = 5, then 4 − 2 = 2. So 25.`,
  gen:k=>{let a=ri(41+k*20,95+k*60),b=ri(12+k*5,a-8);if(a%10>=b%10&&b%10<9)b=b-(b%10)+ri(a%10+1,9);if(b>=a)b=a-ri(3,9);return{q:`${a} − ${b} = ?`,a:a-b,w:[a-b+10,a-b-10,Math.abs((a%10)-(b%10))+10*(Math.floor(a/10)-Math.floor(b/10))]}}},
 {t:`Multiplication tables`,b:`6 × 7`,ex:`A multiplication is a quick addition: 6 × 7 means 7 + 7 + 7 + 7 + 7 + 7.`,who:['karim',`Karim`,`6 × 7 = 48!`],fix:`Close, Karim — 48 is 6 × 8. 6 × 7 = 42. Tip: 6 × 7 = 6 × 5 + 6 × 2 = 30 + 12.`,
  gen:k=>{const a=ri(2+Math.min(k,4),9),b=ri(3,9);return{q:`${a} × ${b} = ?`,a:a*b,w:[a*(b+1),a*(b-1),a*b+1]}}},
 {t:`Multiplying a big number`,b:`23 × 4`,ex:`Split the big number: 23 × 4 = 20 × 4 + 3 × 4.`,who:['stuA',`Lina`,`23 × 4 = 812!`],fix:`You wrote 8 and 12 side by side, Lina. But 20 × 4 = 80 and 3 × 4 = 12, and 80 + 12 = 92.`,
  gen:k=>{const a=ri(12+k*8,39+k*15),b=ri(3,6+Math.min(k,3));return{q:`${a} × ${b} = ?`,a:a*b,w:[a*b+b,a*b-10,a*(b-1)]}}},
 {t:`Division`,b:`36 ÷ 4`,ex:`Dividing is sharing equally. To check, multiply back: 36 ÷ 4 = 9 because 4 × 9 = 36.`,who:['stuC',`Youssef`,`36 ÷ 4 = 8!`],fix:`Let's check, Youssef: 4 × 8 = 32, not 36. 4 × 9 = 36, so 36 ÷ 4 = 9.`,
  gen:k=>{const b=ri(2+Math.min(k,3),9),c=ri(3,6+k*2),a=b*c;return{q:`${a} ÷ ${b} = ?`,a:c,w:[c+1,c-1,b]}}},
 {t:`Fractions of a number`,b:`¼ of 20`,ex:`To find a quarter of a number, share it into 4 equal parts. ¼ of 20 = 20 ÷ 4 = 5.`,who:['stuB',`Sara`,`¼ of 20 is 80!`],fix:`You multiplied, Sara. A quarter is smaller than the whole: 20 ÷ 4 = 5.`,
  gen:k=>{const F=[['½',2,1],['¼',4,1],['⅓',3,1],['¾',4,3],['⅔',3,2]][Math.min(4,ri(0,1+k))];const n=F[1]*ri(3,6+k*3),ans=n/F[1]*F[2];return{q:fmt(`What is {f} of {n}?`,{f:F[0],n}),a:ans,w:[n*F[2],ans+F[2],n/F[1]]}}},
 {t:`Money problems`,b:`DH`,ex:`Read the story slowly, find the numbers and decide: do we add, subtract, multiply or divide?`,who:['karim',`Karim`,`3 kg at 12 DH... that's 15 DH!`],fix:`You added, Karim. 3 kilos at 12 DH each is 12 + 12 + 12 = 3 × 12 = 36 DH.`,
  gen:k=>{const t=ri(0,3);
   if(t===0){const n=ri(2,4+k),p=ri(5,12+k*2);return{q:fmt(`Mom buys {n} kg of oranges at {p} DH per kilo. How much does she pay?`,{n,p}),a:n*p,w:[n+p,n*p+p,n*p-n],u:1}}
   if(t===1){const n=ri(2,5),p=ri(6,15);return{q:fmt(`A notebook costs {p} DH. Hamza buys {n} notebooks and pays with a 100 DH note. How much change does he get?`,{n,p}),a:100-n*p,w:[n*p,100-p,90-n*p],u:1}}
   if(t===2){const a=ri(30,90+k*20),b=ri(8,a-10);const who=pick(KIDN);return{q:fmt(`{who} has {a} DH and spends {b} DH at the market. How much is left?`,{who,a,b}),a:a-b,w:[a+b,a-b+10,a-b-1],u:1}}
   const p=ri(2,5),n=ri(4,10+k);return{q:fmt(`A loaf of bread costs {p} DH. How many loaves can you buy with {m} DH?`,{p,m:p*n}),a:n,w:[p*n-p,n+1,n-1]}}},
 {t:`Time`,b:`8:45 + 30 min`,ex:`An hour has 60 minutes. When the minutes go past 60, add one hour.`,who:['karim',`Karim`,`8:45 + 30 minutes = 8:75!`],fix:`There is no 8:75, Karim! 45 + 30 = 75 minutes = 1 hour and 15 minutes. So it's 9:15.`,
  gen:k=>{const t=ri(0,2);
   if(t===0){const st=ri(7*60,17*60)-ri(0,3)*5,d=5*ri(3,12+k*3),who=pick(KIDN);const s0=st-st%5;return{q:fmt(`{who} leaves at {t} and walks for {d} minutes. What time does {who} arrive?`,{who,t:hhmm(s0),d}),a:s0+d,w:[s0+d+10,s0+d-5,s0+d+60],f:hhmm}}
   if(t===1){const h=ri(2,5+k);return{q:fmt(`How many minutes are there in {h} hours?`,{h}),a:h*60,w:[h*100,h*60+30,h*30]}}
   const a=ri(8,10),b=ri(a+2,a+5);return{q:fmt(`The school day starts at {a}:00 and ends at {b}:00. How many hours is that?`,{a,b}),a:b-a,w:[b-a+1,b+a,b-a-1]}}},
 {t:`Perimeter and area`,b:`□ 6 cm × 4 cm`,ex:`The perimeter is the distance all around a shape. The area is the space inside: for a rectangle, length × width.`,who:['stuA',`Lina`,`A 6 by 4 rectangle has a perimeter of 24!`],fix:`24 is its area, Lina (6 × 4). The perimeter goes all around: 6 + 4 + 6 + 4 = 20 cm.`,
  gen:k=>{const a=ri(3,8+k*2),b=ri(2,a);if(R()<.5)return{q:fmt(`A rectangle is {a} cm long and {b} cm wide. What is its perimeter?`,{a,b}),a:2*(a+b),w:[a*b,a+b,2*(a+b)+2],u:2};return{q:fmt(`A rectangle is {a} cm long and {b} cm wide. What is its area?`,{a,b}),a:a*b,w:[2*(a+b),a+b,a*b+a],u:3}}},
 {t:`Percentages`,b:`10% · 50% · 2.5%`,ex:`"Per cent" means "out of 100". 10% is a tenth, 50% is half, 25% is a quarter.`,who:['stuC',`Youssef`,`10% of 70 is 10!`],fix:`10% is a tenth, Youssef: 70 ÷ 10 = 7.`,
  gen:k=>{const t=ri(0,Math.min(3,1+k));
   if(t===0){const n=10*ri(3,20);return{q:fmt(`What is 10% of {n}?`,{n}),a:n/10,w:[10,n/10+10,n/100*5]}}
   if(t===1){const n=2*ri(10,60);return{q:fmt(`What is 50% of {n}?`,{n}),a:n/2,w:[50,n/2+5,n/4]}}
   if(t===2){const n=4*ri(5,30);return{q:fmt(`What is 25% of {n}?`,{n}),a:n/4,w:[25,n/2,n/4+5]}}
   const n=40*ri(5,30);return{q:fmt(`Zakat is 2.5%. What is 2.5% of {n} DH?`,{n}),a:n/40,w:[n/10,n/40+5,n/4],u:1}}},
];
const MATH_REVIEW={t:`Review: a bit of everything`,b:`+ − × ÷`,ex:`Today we mix everything we have learned. Read each problem carefully!`};
function mathProblem(u,k){const P=u.gen(k);const F=P.f||(P.u===1?(v=>v+' DH'):P.u===2?(v=>v+' cm'):P.u===3?(v=>v+' cm²'):String);const o=opts3(P.a,P.w,F);return{q:P.q,opts:o.opts,i:o.i,ans:F(P.a)}}
async function mathLesson(n){const T_=`Ms. Salma`;const rev=n>=MATH.length;const u=rev?MATH_REVIEW:MATH[n];
 await board(u.b);await say(fmt(`Mathematics. Today: {t}.`,{t:tr(u.t)}),T_);await say(u.ex,T_);
 if(!rev){await classSay(u.who[0],u.who[1],u.who[2]);await say(u.fix,T_)}
 await say(`Now it's your turn, Hamza: five problems, from easy to hard.`,T_);
 let good=0;for(let k=0;k<5;k++){const unit=rev?MATH[ri(0,MATH.length-1)]:u;const p=mathProblem(unit,rev?Math.min(6,2+k):k);await board(p.q.length<18?p.q:u.b);
 await quiz(RAW(fmt(tr(`Problem {a} of 5`),{a:k+1})+'\n'+tr(p.q)),p.opts.map(o=>RAW(tr(o))),p.i,null,`Not quite — try again, step by step.`,T_);good++}
 await say(`Well done! Practising a little every day is how we get strong in mathematics.`,T_)}
