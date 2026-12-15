const a=require('node:assert/strict'),R=require('./clean-run'),S=require('./smart-coach'),A=require('./adaptive');
const d='2026-12-14',now=Date.parse(d+'T12:00Z'),day=x=>new Date(x).toISOString().slice(0,10);
for(const schedule of [[],Array(7).fill('match'),Array(7).fill('team')]){
 const runs=[{started:'2026-12-13T10:00Z',seconds:600,guided:{id:'RL-P007'}}];
 a.equal(R.contextualRecommendation(runs,now,schedule,[],day).id,'RL-P006');
 a.equal(R.contextualRecommendation(runs,now,schedule,[],day,{date:d,form:'exhausted'}).id,null);
 a.deepEqual(S.adapt(A.weeklyPlan(d),d,[],schedule,A),S.adapt(A.weeklyPlan(d),d,[],[],A));
}
console.log('Independent cross-load checks passed');
