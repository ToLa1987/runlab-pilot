const assert=require('node:assert/strict'),A=require('./run-phase-analysis');
const points=Array.from({length:13},(_,i)=>({runPhase:0,segment:0,accuracy:5,t:100000+i*1000,active:i,m:i*3}));
const record={guided:{phasePlan:[{tone:'brisk',unit:'seconds',value:15}]},points};
assert.equal(A.summarize(record)[0].kmh,10.8);
for(const patch of [{accuracy:15},{segment:1},{runPhase:1},{t:200000}]){const p=points.map((x,i)=>i%2?{...x,...patch}:x);assert.equal(A.summarize({...record,points:p})[0].kmh,null);}
assert.equal(A.summarize({...record,guided:{phasePlan:[{tone:'fast',unit:'seconds',value:5}]}})[0].kmh,null);
assert.equal(A.summarize({points}),null);
console.log('phase analysis passed');
