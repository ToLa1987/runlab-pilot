const a=require('node:assert/strict'),A=require('./adaptive'),C=require('./smart-coach'),R=require('./clean-run'),F=require('./program-filter'),P=require('./programs');
const date='2026-12-07',now=new Date(2026,11,7,12).getTime(),base=A.weeklyPlan(date),free=Array(7).fill('free');
for(const [i,v] of [[0,'team'],[0,'match'],[6,'team'],[6,'match'],[1,'match']]){const w=[...free];w[i]=v;const p=C.adapt(base,date,[],w,A);a.deepEqual(p,C.adapt(base,date,[],null,A));a.deepEqual(A.readiness(p,'exhausted').ids,p.ids);a.ok(R.contextualRecommendation([],now,w).id);a.equal(F.adaptive(P,'Ganzkörper',15,{now,schedule:w}).program!=null,true);a.equal(C.adapt(base,date,[{date,kind:'daily',done:1,sessionEffort:5}],w,A).context,'dailyRecovery');}
for(const w of [null,[],['match'],Array(7).fill('bad'),free])a.deepEqual(C.adapt(base,date,[],w,A),C.adapt(base,date,[],null,A));
console.log('Football planning, precedence, Sunday rollover and invalid settings passed');
