const A=require('node:assert/strict'), R=require('./run-programs'), C=require('./clean-run'), P=require('./pilot-engine');
A.equal(R.list.length,23); A.equal(new Set(R.list.map(p=>C.description(p.id))).size,23);
for(const p of R.list){for(let l=0;l<=3;l++){const phases=C.plan(p,l).phases||P.phases;A.equal(phases[0].unit,'seconds');if(p.id==='RL-P006')A.ok(phases[0].value>=300);else A.equal(phases[0].optionalWarmup,true);if(p.openEnded)A.equal(p.id,'RL-P023');let confirmed=false;for(const x of phases){A.ok(x.speech);if(x.unit==='confirm')confirmed=true;else A.ok(Number.isFinite(x.value)&&x.value>0);if(x.area)A.ok(confirmed);}}}
console.log('23 program descriptions and phase structure checked');
