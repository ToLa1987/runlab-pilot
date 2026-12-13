const A=require('node:assert/strict'),R=require('./clean-run'),P=require('./run-programs');
for(const id of ['RL-P016','RL-P017','RL-P018']){const p=P.get(id);A.ok(Number.isFinite(R.minutes(p)));A.ok(!R.duration(p).includes('null'));A.equal(R.minutes(p),Math.round(p.phases.filter(x=>x.unit==='seconds').reduce((n,x)=>n+x.value,0)/60));}
A.equal(R.minutes(P.get('RL-P005')),null);A.equal(R.duration(P.get('RL-P005')),'Zeit & Strecke');A.equal(new Set(['RL-P016','RL-P017','RL-P018'].map(R.description)).size,3);console.log('Duration and description checks passed');
