const assert=require('node:assert/strict'),A=require('./adaptive'),C=require('./smart-coach'),R=require('./clean-run');
for(let i=1;i<=7;i++){
 const date='2026-12-0'+i,base=A.weeklyPlan(date),now=Date.parse(date+'T12:00:00Z'),day=x=>new Date(x).toISOString().slice(0,10);
 for(const value of ['free','team','match'])for(let j=0;j<7;j++){
 const w=Array(7).fill('free');w[j]=value;
 const k=(new Date(date+'T12:00:00Z').getUTCDay()+6)%7;const gentle=w[k]!=='free'||w[(k+6)%7]!=='free'||w[(k+1)%7]==='match';assert.equal(C.adapt(base,date,[],w,A).context,gentle?'footballRecovery':'normal');
 assert.equal(R.contextualRecommendation([],now,w,[],day).id,w[k]==='match'||w[(k+1)%7]==='match'?'RL-P008':w[k]==='team'?'RL-P004':R.contextualRecommendation([],now,null,[],day).id);
 }
}
console.log('147 calendar-aware scenarios passed');
