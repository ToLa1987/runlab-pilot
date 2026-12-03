const A=require('./adaptive'),C=require('./smart-coach'),assert=require('node:assert/strict');
const row=date=>({date,kind:'daily',finishedPlan:true,done:7,total:7,sessionEffort:2});
const records=['2026-11-02','2026-11-09','2026-11-16','2026-11-23'].map(row);
for(const [date,week] of [['2026-11-03',1],['2026-11-10',2],['2026-11-17',3],['2026-11-24',4],['2026-11-30',1]])assert.equal(C.phase(date,records).week,week);
const d='2026-11-24',base=A.weeklyPlan(d,records);const p=C.adapt(base,d,records,null,A);assert.equal(p.context,'cycleRecovery');assert(p.seconds+p.warmup+p.cooldown>=900);
assert.equal(C.adapt(base,d,records,['free','match','free','free','free','free','free'],A).context,'cycleRecovery');
assert.equal(C.phase('2027-01-01',records).week,1);
assert.deepEqual(C.adapt(A.weeklyPlan('2026-11-17',records),'2026-11-17',records,null,A).targets,A.weeklyPlan('2026-11-17',records).targets);
console.log('Development cycle checks passed');
