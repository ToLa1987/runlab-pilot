const a=require('node:assert/strict'),P=require('./pilot-engine'),R=require('./run-programs');
for(const id of ['RL-P016','RL-P017','RL-P018']){const phases=R.get(id).phases.filter(x=>!x.optionalWarmup);const e=new P.Engine(phases,id);e.confirm(false);a(!e.done);a(!e.phase.area);a.equal(e.phase.value,phases.filter(x=>x.area).reduce((n,x)=>n+x.value,0));a(P.restore(phases,id,{log:e.log,progress:0}));e.step(e.phase.value,0);a(e.done);}
console.log('Safety replacement remains reachable after declining final area block.');
