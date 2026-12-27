const a=require('node:assert/strict'), A=require('./adaptive'), S=require('./smart-coach'), R=require('./clean-run');
const d='2026-12-14', now=Date.parse(d+'T12:00:00Z'), day=x=>new Date(x).toISOString().slice(0,10), base=A.weeklyPlan(d);
for(const type of ['team','match','free']) {const w=Array(7).fill(type);a.deepEqual(S.adapt(base,d,[],w,A),S.adapt(base,d,[],[],A));a.deepEqual(R.contextualRecommendation([],now,w,[],day),R.contextualRecommendation([],now,[],[],day));}
a.deepEqual(A.weeklyPlan('2026-12-15').ids,A.weeklyPlan('2026-12-15').ids);a.notDeepEqual(A.weeklyPlan('2026-12-15').ids,base.ids);
a.notEqual(A.weeklyPlan('2026-12-15',[{kind:'daily',date:d,finishedPlan:true,done:1,total:1,answers:[]}]).focus,base.focus);
a.equal(R.contextualRecommendation([],now,[],[],day,{date:d,form:'exhausted'}).id,null);
console.log('Independent coach OK');
