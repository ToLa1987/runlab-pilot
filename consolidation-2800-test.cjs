const assert=require('node:assert/strict'),R=require('./clean-run'),C=require('./smart-coach'),A=require('./adaptive');
const day=x=>new Date(x).toISOString().slice(0,10),week=Array(7).fill('free');
const row=(date,effort=2)=>({date,kind:'daily',finishedPlan:true,done:7,total:7,sessionEffort:effort});
const rec=(date,rows)=>R.contextualRecommendation([],Date.parse(date+'T12:00:00Z'),week,rows,day);
for(const [date,rows,context] of [['2026-11-24',[row('2026-11-02'),row('2026-11-16')],'normal'],['2026-11-20',[row('2026-11-15',4),row('2026-11-17',5)],'light']]){assert.equal(C.adapt(A.weeklyPlan(date,rows),date,rows,week,A).context,context);assert.equal(rec(date,rows).id,context==='normal'?'RL-P002':null);}
assert.equal(rec('2026-11-20',[row('2026-11-15'),row('2026-11-17')]).id,'RL-P002');
console.log('Cross-coach recommendation checks passed');
