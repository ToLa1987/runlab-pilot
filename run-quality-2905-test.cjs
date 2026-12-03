const A=require('node:assert/strict'), R=require('./run-programs'), C=require('./clean-run'), P=require('./pilot-engine');
A.equal(R.list.length,18); A.equal(new Set(R.list.map(p=>C.description(p.id))).size,18);
for(const p of R.list){for(let l=0;l<=3;l++){const phases=C.plan(p,l).phases||P.phases;A.equal(phases[0].unit,'seconds');A.ok(phases[0].value>=300);A.ok(phases.at(-1).value>=180);let confirmed=false;for(const x of phases){A.ok(x.speech);if(x.unit==='confirm')confirmed=true;else A.ok(Number.isFinite(x.value)&&x.value>0);if(x.area)A.ok(confirmed);}}}
console.log('18 program descriptions and phase structure checked');
