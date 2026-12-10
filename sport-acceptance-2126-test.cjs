const assert=require('node:assert/strict'),A=require('./adaptive'),C=require('./smart-coach');
let count=0;
for(let n=0;n<2187;n++){
 let x=n;const week=Array.from({length:7},()=>{const v=['free','team','match'][x%3];x=Math.floor(x/3);return v;});
 for(let i=0;i<7;i++){
 const date='2026-12-'+String(7+i).padStart(2,'0'),base=A.weeklyPlan(date),p=C.adapt(base,date,[],week,A);
 assert(p.seconds+p.warmup+p.cooldown>=900);
 assert.equal(p.context,(week[i]!=='free'||week[(i+6)%7]!=='free'||week[(i+1)%7]==='match')?'footballRecovery':'normal');
 assert.equal(A.readiness(p,'exhausted').ids.length,0);
 const t=A.readiness(p,'tired');assert(t.seconds+t.warmup+t.cooldown>=900);assert(t.ids.every(id=>[4,6].includes(A.rule(id).g)));
 count++;
 }
}
console.log(`${count} schedule/day combinations: minimum duration, calendar-aware recommendations, reduced intensity, readiness`);
