const assert=require('node:assert/strict'),A=require('./adaptive'),C=require('./smart-coach'),R=require('./clean-run');
for(let i=1;i<=7;i++){
 const date='2026-12-0'+i,base=A.weeklyPlan(date),now=Date.parse(date+'T12:00:00Z'),day=x=>new Date(x).toISOString().slice(0,10);
 for(const value of ['free','team','match'])for(let j=0;j<7;j++){
 const w=Array(7).fill('free');w[j]=value;
 assert.deepEqual(C.adapt(base,date,[],w,A),C.adapt(base,date,[],null,A));
 assert.deepEqual(R.contextualRecommendation([],now,w,[],day),R.contextualRecommendation([],now,null,[],day));
 }
}
console.log('147 calendar independence scenarios passed');
