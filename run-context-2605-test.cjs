const A=require('node:assert/strict'),R=require('./clean-run');
const now=Date.parse('2026-12-03T12:00:00Z'), day=x=>new Date(x).toISOString().slice(0,10), week=Array(7).fill('free');
const rec=(w=week,f=[],r=[])=>R.contextualRecommendation(r,now,w,f,day);
A.equal(rec().id,'RL-P002');for(const [i,v] of [[3,'match'],[3,'team'],[2,'match'],[4,'match']]){const w=[...week];w[i]=v;A.equal(rec(w).id,v==='match'&&(i===3||i===4)?'RL-P008':v==='team'&&i===3?'RL-P004':'RL-P002')}
A.equal(rec(week,[{date:'2026-12-02',done:2,sessionEffort:4}]).id,null);
A.equal(rec(week,[{date:'2026-12-01',done:2,sessionEffort:4}]).id,'RL-P002');
const run={started:'2026-12-02T12:00:00Z',seconds:600,guided:{id:'RL-P007',level:0,completed:true},sessionEffort:5};
A.equal(rec(week,[],[run]).id,null);A.equal(R.level([run],'RL-P007',now),0);A.equal(R.level([{...run,sessionEffort:3}],'RL-P007',now),0);
console.log('Run context checks passed');
