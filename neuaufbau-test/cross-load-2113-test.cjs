const assert=require('node:assert/strict'),R=require('./clean-run'),C=require('./smart-coach'),A=require('./adaptive');
const date='2026-12-03',now=Date.parse(date+'T12:00:00Z'),day=x=>new Date(x).toISOString().slice(0,10),week=Array(7).fill('free');
const row=(date,sessionEffort)=>({kind:'daily',date,sessionEffort,done:3,total:3,finishedPlan:true});
const rows=[row('2026-12-01',5),row('2026-12-01',2),row('2026-11-30',4)];
for(const f of [rows,[...rows].reverse(),[rows[1],rows[2],rows[0]]]){
 assert.equal(R.contextualRecommendation([],now,week,f,day).id,null);
 assert.equal(C.adapt(A.weeklyPlan(date,[]),date,f,week,A).context,'light');
}
assert.notEqual(R.contextualRecommendation([],now,week,rows.slice(0,2),day).id,null);
for(const [i,v] of [[3,'match'],[3,'team'],[4,'match'],[5,'match'],[2,'match']]){const w=[...week];w[i]=v;assert.equal(R.contextualRecommendation([],now,w,[],day).id,v==='match'&&(i===3||i===4)?'RL-P008':v==='team'&&i===3?'RL-P004':'RL-P002');}
console.log('Cross-training load consistency passed');
