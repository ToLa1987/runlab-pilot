const assert=require('node:assert/strict'),A=require('./adaptive');
const d='2026-12-07',p=A.weeklyPlan(d),id=p.ids[0],v=p.targets[id];
const row=(date,effort,feedback='right',value=v)=>({kind:'daily',date,sessionEffort:effort,answers:[{id,value,feedback,confirmed:true}]});
const a=row(d,2),b=row('2026-12-14',2),hard=row('2026-12-14',5);
for(const records of [[a,b,hard],[hard,b,a],[a,hard,b]])assert.equal(A.weeklyPlan('2026-12-21',records).targets[id],v);
assert.equal(A.weeklyPlan('2026-12-14',[a,a]).targets[id],v);
assert.equal(A.weeklyPlan('2026-12-21',[a,b]).targets[id],v+1);
assert.equal(A.weeklyPlan('2026-12-21',[a,b,row('2026-12-14',2,'right',v+1)]).targets[id],v);
for(let i=7;i<14;i++){const date='2026-12-'+String(i).padStart(2,'0');const q=A.weeklyPlan(date,[],Object.fromEntries(Array.from({length:120},(_,j)=>['FIT-'+String(j+1).padStart(3,'0'),{value:99}])));assert(q.seconds+q.warmup+q.cooldown>=900&&q.seconds+q.warmup+q.cooldown<=1020);}
console.log('Duplicate exposure, conflicting feedback, and maximum weekly duration checked');
